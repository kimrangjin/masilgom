import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createHash, randomUUID } from 'crypto'

function getIpHash(req: NextRequest): string {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  const salt = process.env.IP_HASH_SALT || 'masilgom_salt_2026'
  return createHash('sha256').update(ip + salt).digest('hex').slice(0, 32)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId } = body
    if (!productId) return NextResponse.json({ error: '상품 ID가 필요합니다.' }, { status: 400 })

    // voter_key: mg_voter 쿠키 (없으면 발급)
    let voterKey = request.cookies.get('mg_voter')?.value
    const isNewVoter = !voterKey
    if (!voterKey) voterKey = randomUUID()

    const ipHash = getIpHash(request)
    const supabase = createClient()

    // 상품 존재/상태 확인
    const { data: product, error: prodErr } = await supabase
      .from('products')
      .select('id, name, status')
      .eq('id', productId)
      .single()

    if (prodErr || !product) return NextResponse.json({ error: '상품을 찾을 수 없습니다.' }, { status: 404 })
    if (product.status === 'closed' || product.status === 'dropped') {
      return NextResponse.json({ error: '투표가 불가능한 상품입니다.' }, { status: 403 })
    }

    // 투표 등록
    const { error: insertErr } = await supabase
      .from('votes')
      .insert({ product_id: productId, voter_key: voterKey, ip_hash: ipHash })

    if (insertErr) {
      if (insertErr.code === '23505') return NextResponse.json({ error: '이미 투표하셨습니다.' }, { status: 409 })
      return NextResponse.json({ error: '투표 처리 중 오류가 발생했습니다.' }, { status: 500 })
    }

    // 응답 (신규 투표자는 쿠키 세팅)
    const res = NextResponse.json({ success: true }, { status: 201 })
    if (isNewVoter) {
      res.cookies.set('mg_voter', voterKey, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 365, // 1년
        path: '/',
      })
    }
    return res
  } catch {
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId } = body
    console.log('[vote DELETE] productId:', productId)
    if (!productId) return NextResponse.json({ error: '상품 ID가 필요합니다.' }, { status: 400 })

    const voterKey = request.cookies.get('mg_voter')?.value
    console.log('[vote DELETE] voterKey:', voterKey ? '있음' : '없음')
    if (!voterKey) return NextResponse.json({ error: '투표 기록이 없습니다.' }, { status: 404 })

    const supabase = createClient()
    const { error } = await supabase
      .from('votes')
      .delete()
      .eq('product_id', productId)
      .eq('voter_key', voterKey)

    if (error) {
      console.error('[vote DELETE] supabase error:', error)
      return NextResponse.json({ error: '취소 처리 중 오류가 발생했습니다.', detail: error.message }, { status: 500 })
    }
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error('[vote DELETE] catch:', e)
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
