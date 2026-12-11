import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  try {
    const { name, phone, order_number, kakao_code, agreed, event_id } = await req.json()

    if (!name?.trim() || !phone?.trim() || !order_number?.trim() || !kakao_code?.trim()) {
      return NextResponse.json({ error: '모든 항목을 입력해 주세요.' }, { status: 400 })
    }
    if (!agreed) {
      return NextResponse.json({ error: '개인정보 수집·이용에 동의해 주세요.' }, { status: 400 })
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )

    const { error } = await supabase.from('event_entries').insert({
      name: name.trim(),
      phone: phone.trim(),
      order_number: order_number.trim(),
      kakao_code: kakao_code.trim(),
      event_id: event_id || null,
      agreed_at: new Date().toISOString(),
    })

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: '이미 참여하신 주문번호입니다.' }, { status: 409 })
      }
      return NextResponse.json({ error: '제출 중 오류가 발생했습니다.' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
