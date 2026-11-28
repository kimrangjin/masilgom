import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendKakaoChannelNotify, VOTE_THRESHOLD } from '@/lib/kakao-notify'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { product_id, voter_id } = body

    if (!product_id || !voter_id) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 })
    }

    const supabase = createClient()

    // 상품 존재 여부 및 종료 상태 확인
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('id, name, status, notified_at')
      .eq('id', product_id)
      .single()

    if (productError || !product) {
      return NextResponse.json({ error: '상품을 찾을 수 없습니다.' }, { status: 404 })
    }

    if (product.status === '종료') {
      return NextResponse.json({ error: '소싱이 종료된 상품입니다.' }, { status: 403 })
    }

    // 투표 등록 (unique 위반 시 23505 오류)
    const { error: insertError } = await supabase
      .from('votes')
      .insert({ product_id, voter_id })

    if (insertError) {
      if (insertError.code === '23505') {
        return NextResponse.json({ error: '이미 투표하셨습니다.' }, { status: 409 })
      }
      return NextResponse.json({ error: '투표 처리 중 오류가 발생했습니다.' }, { status: 500 })
    }

    // 임계값 도달 여부 확인 (이미 알림 발송된 상품은 건너뜀)
    if (!product.notified_at) {
      const { count } = await supabase
        .from('votes')
        .select('*', { count: 'exact', head: true })
        .eq('product_id', product_id)

      if (count !== null && count >= VOTE_THRESHOLD) {
        // 상태 변경 + notified_at 기록 (동시 요청 중복 방지)
        const { data: updated } = await supabase
          .from('products')
          .update({
            status: '공동구매 예정',
            notified_at: new Date().toISOString(),
          })
          .eq('id', product_id)
          .is('notified_at', null) // 아직 알림 안 간 경우에만
          .select('id')
          .single()

        // updated가 있으면 이번 요청이 알림 발송 담당
        if (updated) {
          try {
            await sendKakaoChannelNotify({
              productId: product_id,
              productName: product.name,
              voteCount: count,
            })
          } catch (notifyErr) {
            // 알림 실패는 투표 자체를 실패로 만들지 않음
            console.error('[votes] 카카오 알림 발송 실패:', notifyErr)
          }
        }
      }
    }

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
