import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  const { count = 10 } = await req.json()
  const n = Math.min(Math.max(1, Number(count)), 100)

  const supabase = createAdminClient()

  const { data: eligible, error } = await supabase
    .from('event_entries')
    .select('id')
    .eq('is_winner', false)
    .eq('pii_deleted', false)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  if (!eligible || eligible.length === 0) {
    return NextResponse.json({ error: '추첨 대상이 없습니다.' }, { status: 400 })
  }

  const shuffled = [...eligible].sort(() => Math.random() - 0.5)
  const winners = shuffled.slice(0, Math.min(n, shuffled.length))
  const winnerIds = winners.map((w) => w.id)

  const { error: updateError } = await supabase
    .from('event_entries')
    .update({ is_winner: true })
    .in('id', winnerIds)

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true, winner_count: winnerIds.length })
}
