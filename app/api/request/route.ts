import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createHash } from 'crypto'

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
    const { name, link, reason } = body

    if (!name?.trim()) return NextResponse.json({ error: '상품명이 필요합니다.' }, { status: 400 })

    const ipHash = getIpHash(request)
    const supabase = createClient()

    // IP 하루 5건 제한 체크
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const { count } = await supabase
      .from('product_requests')
      .select('*', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', today.toISOString())

    if (count !== null && count >= 5) {
      return NextResponse.json({ error: '하루 요청 한도(5건)에 도달했습니다.' }, { status: 429 })
    }

    const { error } = await supabase.from('product_requests').insert({
      name: name.trim().slice(0, 200),
      link: link?.trim().slice(0, 500) || null,
      reason: reason?.trim().slice(0, 500) || null,
      ip_hash: ipHash,
      status: 'new',
    })

    if (error) return NextResponse.json({ error: '요청 저장 중 오류가 발생했습니다.' }, { status: 500 })
    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
