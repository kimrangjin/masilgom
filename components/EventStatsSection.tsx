import { createAdminClient } from '@/lib/supabase/admin'

interface Winner {
  masked_name: string
  masked_phone: string | null
  prize_description: string
}

interface StatsData {
  total_entries: number
  paid_winners: Winner[]
}

export default async function EventStatsSection({ eventId }: { eventId: string }) {
  let stats: StatsData = { total_entries: 0, paid_winners: [] }
  try {
    const supabase = createAdminClient()
    const { data } = await supabase.rpc('get_event_stats', { p_event_id: eventId })
    if (data) stats = data
  } catch {}

  const winners = stats.paid_winners ?? []

  return (
    <div className="flex-shrink-0 rounded-2xl px-5 py-4 flex items-center gap-4"
      style={{ background: '#fff', border: '1px solid #eadcc2' }}>
      <span className="text-2xl">👥</span>
      <div>
        <p className="text-xs font-bold" style={{ color: '#8a9e96' }}>현재 참여 인원</p>
        <p className="text-xl font-bold" style={{ color: '#183328' }}>
          {stats.total_entries.toLocaleString()}명 참여 중
        </p>
      </div>
    </div>
  )
}
