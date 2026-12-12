import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { filterByCooldown } from '@/lib/winner-cooldown'

export async function POST(req: NextRequest, { params }: { params: { eventId: string } }) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const { count = 10 } = await req.json()
  const n = Math.min(Math.max(1, Number(count)), 100)
  const supabase = createAdminClient()

  // 이벤트 당첨 인원 수 조회 (쿨다운 임계값 계산용)
  const { data: event } = await supabase
    .from('events')
    .select('winner_count')
    .eq('id', params.eventId)
    .single()
  const winnerCount = event?.winner_count ?? n

  const { data: eligible, error } = await supabase
    .from('event_entries')
    .select('id, name')
    .eq('event_id', params.eventId)
    .eq('is_winner', false)
    .eq('pii_deleted', false)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  if (!eligible?.length) return NextResponse.json({ error: '추첨 대상이 없습니다.' }, { status: 400 })

  const { pool, cooldownApplied, excludedCount } = await filterByCooldown(supabase, eligible, winnerCount)

  const winners = [...pool].sort(() => Math.random() - 0.5).slice(0, n)
  const { error: upErr } = await supabase
    .from('event_entries').update({ is_winner: true }).in('id', winners.map(w => w.id))
  if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 })

  return NextResponse.json({
    ok: true,
    winner_count: winners.length,
    cooldown_applied: cooldownApplied,
    excluded_by_cooldown: excludedCount,
  })
}
