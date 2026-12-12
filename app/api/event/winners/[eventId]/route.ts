import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('event_entries')
    .select('name, created_at, prize_paid')
    .eq('event_id', params.eventId)
    .eq('is_winner', true)
    .order('created_at', { ascending: true })

  if (error) return NextResponse.json({ winners: [] })

  const winners = (data ?? []).map((e, i) => ({
    number: i + 1,
    name: e.name?.startsWith('@') ? e.name : '@' + (e.name || ''),
    paid: e.prize_paid ?? false,
    date: new Date(e.created_at).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' }),
  }))

  return NextResponse.json({ winners })
}
