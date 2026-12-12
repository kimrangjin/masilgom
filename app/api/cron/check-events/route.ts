import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { filterByCooldown } from '@/lib/winner-cooldown'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  // Vercel Cron 인증
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createAdminClient()
  const now = new Date().toISOString()

  // 기간 종료된 active 이벤트 조회
  const { data: expired, error } = await supabase
    .from('events')
    .select('id, winner_count, prizes')
    .eq('status', 'active')
    .not('end_date', 'is', null)
    .lt('end_date', now)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  if (!expired?.length) return NextResponse.json({ ok: true, processed: 0 })

  const results = []

  for (const event of expired) {
    // 이름+휴대번호 중복 제거: 동일인 중 가장 먼저 응모한 1건만
    const { data: allEntries } = await supabase
      .from('event_entries')
      .select('id, name, phone')
      .eq('event_id', event.id)
      .eq('is_winner', false)
      .eq('pii_deleted', false)
      .order('created_at', { ascending: true })

    if (!allEntries?.length) {
      await supabase.from('events').update({ status: 'completed' }).eq('id', event.id)
      results.push({ id: event.id, winners: 0 })
      continue
    }

    // 이름+휴대번호 기준 중복 제거
    const seen = new Set<string>()
    const unique: { id: string; name: string | null }[] = []
    for (const e of allEntries) {
      const key = `${(e.name ?? '').trim()}|${(e.phone ?? '').trim()}`
      if (!seen.has(key)) { seen.add(key); unique.push({ id: e.id, name: e.name }) }
    }

    // 3개월 쿨다운 필터 적용
    const { pool: cooldownPool } = await filterByCooldown(supabase, unique, event.winner_count)

    // 경품 종류별 순서대로 추첨
    const prizes: Array<{ description: string; image_url?: string; count: number }> = event.prizes ?? []
    let totalWinners = 0

    if (prizes.length > 0) {
      let pool = [...cooldownPool].sort(() => Math.random() - 0.5)
      for (const prize of prizes) {
        const batch = pool.slice(0, prize.count)
        if (batch.length === 0) break
        await supabase.from('event_entries')
          .update({ is_winner: true, prize_description: prize.description })
          .in('id', batch.map(b => b.id))
        pool = pool.slice(batch.length)
        totalWinners += batch.length
      }
    } else {
      // prizes 없으면 기존 방식 (winner_count 사용)
      const shuffled = [...cooldownPool].sort(() => Math.random() - 0.5)
      const winnerIds = shuffled.slice(0, event.winner_count).map(u => u.id)
      await supabase.from('event_entries').update({ is_winner: true }).in('id', winnerIds)
      totalWinners = winnerIds.length
    }

    await supabase.from('events').update({ status: 'completed' }).eq('id', event.id)
    results.push({ id: event.id, winners: totalWinners })
  }

  return NextResponse.json({ ok: true, processed: results.length, results })
}
