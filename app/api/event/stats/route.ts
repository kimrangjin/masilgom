import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = createAdminClient()
  const { data, error } = await supabase.rpc('get_event_public_stats')

  if (error) {
    return NextResponse.json({ total_entries: 0, paid_winners: [] })
  }

  return NextResponse.json(data ?? { total_entries: 0, paid_winners: [] })
}
