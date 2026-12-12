import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const supabase = createAdminClient()
  const [{ data: event }, { data: entries }] = await Promise.all([
    supabase.from('events').select('*').eq('id', params.eventId).single(),
    supabase.from('event_entries')
      .select('id, name, phone, order_number, kakao_code, created_at, is_winner, prize_paid, prize_description, masked_name, masked_phone, pii_deleted')
      .eq('event_id', params.eventId)
      .order('created_at', { ascending: false }),
  ])
  return NextResponse.json({ event: event ?? null, entries: entries ?? [] })
}

export async function PATCH(req: NextRequest, { params }: { params: { eventId: string } }) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const body = await req.json()
  const supabase = createAdminClient()
  const { error } = await supabase.from('events').update(body).eq('id', params.eventId)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

export async function DELETE(_: Request, { params }: { params: { eventId: string } }) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const supabase = createAdminClient()
  await supabase.from('event_entries').delete().eq('event_id', params.eventId)
  const { error } = await supabase.from('events').delete().eq('id', params.eventId)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
