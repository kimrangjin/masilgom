import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(_: Request, { params }: { params: { eventId: string } }) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const supabase = createAdminClient()
  const { error, count } = await supabase
    .from('event_entries')
    .update({ name: null, phone: null, order_number: null, pii_deleted: true })
    .eq('event_id', params.eventId)
    .eq('pii_deleted', false)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true, deleted_count: count ?? 0 })
}
