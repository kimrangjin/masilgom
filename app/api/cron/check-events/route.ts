import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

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
    .select('id, winner_count')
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
      // 응모자 없어도 진행완료로 변경
      await supabase.from('events').update({ status: 'completed' }).eq('id', event.id)
      results.push({ id: event.id, winners: 0 })
      continue
    }

    // 이름+휴대번호 기준 중복 제거 (먼저 응모한 건 유지)
    const seen = new Set<string>()
    const unique: string[] = []
    for (const e of allEntries) {
      const key = `${(e.name ?? '').trim()}|${(e.phone ?? '').trim()}`
      if (!seen.has(key)) { seen.add(key); unique.push(e.id) }
    }

    // 랜덤 추첨
    const shuffled = unique.sort(() => Math.random() - 0.5)
    const winnerIds = shuffled.slice(0, event.winner_count)

    // 당첨 처리 + 진행완료
    await supabase.from('event_entries').update({ is_winner: true }).in('id', winnerIds)
    await supabase.from('events').update({ status: 'completed' }).eq('id', event.id)

    results.push({ id: event.id, winners: winnerIds.length })
  }

  return NextResponse.json({ ok: true, processed: results.length, results })
}
