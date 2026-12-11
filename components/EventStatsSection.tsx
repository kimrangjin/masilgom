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
    <section className="py-8" style={{ background: '#f9f7f0', borderTop: '1px solid #eadcc2', borderBottom: '1px solid #eadcc2' }}>
      <div className="container-main">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl px-6 py-4 text-center flex-shrink-0" style={{ background: '#183328' }}>
              <p className="text-xs font-bold tracking-widest mb-1" style={{ color: '#f2b866' }}>현재 참여</p>
              <p className="text-3xl font-bold text-white">
                {stats.total_entries.toLocaleString()}
                <span className="text-sm ml-1" style={{ color: '#8aad9d' }}>건</span>
              </p>
            </div>
            {winners.length === 0 ? (
              <p className="text-sm" style={{ color: '#4d5f55' }}>
                아직 당첨자가 없어요!<br />
                <span className="font-bold" style={{ color: '#183328' }}>지금 참여하면 당첨 확률 UP ↑</span>
              </p>
            ) : (
              <p className="text-sm font-bold" style={{ color: '#183328' }}>경품 지급 완료 내역</p>
            )}
          </div>

          {winners.length > 0 && (
            <div className="flex flex-col gap-2">
              {winners.map((w, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
                  <span className="text-lg">🎉</span>
                  <div>
                    <span className="font-bold mr-2" style={{ color: '#183328' }}>{w.masked_name}</span>
                    {w.masked_phone && (
                      <span className="font-mono text-xs" style={{ color: '#4d5f55' }}>{w.masked_phone}</span>
                    )}
                  </div>
                  <span className="text-xs" style={{ color: '#4d5f55' }}>· {w.prize_description}</span>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: '#e6f4ed', color: '#24493a' }}>
                    지급완료
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
