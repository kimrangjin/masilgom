import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET(_: Request, { params }: { params: { eventId: string } }) {
  const supabase = createAdminClient()
  const { data } = await supabase.rpc('get_event_stats', { p_event_id: params.eventId })
  return NextResponse.json(data ?? { total_entries: 0, paid_winners: [] })
}
