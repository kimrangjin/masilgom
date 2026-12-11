import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const { id, prize_description } = await req.json()
  if (!id || !prize_description?.trim()) return NextResponse.json({ error: '필수 항목 누락' }, { status: 400 })
  const supabase = createAdminClient()
  const { data: entry } = await supabase.from('event_entries').select('name, phone').eq('id', id).single()
  if (!entry?.name) return NextResponse.json({ error: '이름 정보가 없습니다. PII가 이미 파기되었을 수 있습니다.' }, { status: 400 })
  const masked_name = entry.name.charAt(0) + '**'
  const digits = (entry.phone ?? '').replace(/\D/g, '')
  const masked_phone = digits.length >= 7 ? `${digits.slice(0, 3)}-${digits.slice(3, 5)}**-****` : null
  const { error } = await supabase
    .from('event_entries')
    .update({ prize_paid: true, prize_description: prize_description.trim(), masked_name, masked_phone })
    .eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true, masked_name, masked_phone })
}
