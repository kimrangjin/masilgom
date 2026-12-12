import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

function maskName(name: string) {
  if (name.length <= 1) return name
  if (name.length === 2) return name.charAt(0) + '*'
  return name.charAt(0) + '*'.repeat(name.length - 2) + name.charAt(name.length - 1)
}

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('event_entries')
    .select('name, created_at, prize_paid')
    .eq('event_id', params.eventId)
    .eq('is_winner', true)
    .eq('pii_deleted', false)
    .order('created_at', { ascending: true })

  if (error) return NextResponse.json({ winners: [] })

  const winners = (data ?? []).map((e, i) => ({
    number: i + 1,
    name: maskName(e.name),
    paid: e.prize_paid ?? false,
    date: new Date(e.created_at).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' }),
  }))

  return NextResponse.json({ winners })
}
