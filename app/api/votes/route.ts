import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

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
      .select('id, status')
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

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
