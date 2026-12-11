interface Winner {
  masked_name: string
  prize_description: string
}

interface StatsData {
  total_entries: number
  paid_winners: Winner[] | null
}

async function fetchStats(): Promise<StatsData> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.masilgom.com'
    const res = await fetch(`${baseUrl}/api/event/stats`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return { total_entries: 0, paid_winners: [] }
    return res.json()
  } catch {
    return { total_entries: 0, paid_winners: [] }
  }
}

export default async function EventPublicStats() {
  const stats = await fetchStats()
  const winners = stats.paid_winners ?? []

  if (stats.total_entries === 0 && winners.length === 0) return null

  return (
    <section className="py-10" style={{ background: '#fff8ec', borderTop: '1px solid #eadcc2' }}>
      <div className="container-main">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* 누적 참여 건수 */}
          <div className="flex-shrink-0">
            <div className="rounded-2xl px-6 py-5 text-center min-w-[160px]" style={{ background: '#183328' }}>
              <p className="text-xs font-bold tracking-widest mb-1" style={{ color: '#f2b866' }}>누적 참여</p>
              <p className="text-3xl font-bold text-white">{stats.total_entries.toLocaleString()}<span className="text-base ml-1" style={{ color: '#8aad9d' }}>건</span></p>
            </div>
          </div>

          {/* 경품 지급 내역 */}
          {winners.length > 0 && (
            <div className="flex-1">
              <p className="text-sm font-bold mb-3" style={{ color: '#183328' }}>경품 지급 완료 내역</p>
              <div className="flex flex-col gap-2">
                {winners.map((w, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
                    style={{ background: '#fff', border: '1px solid #eadcc2' }}
                  >
                    <span className="font-bold" style={{ color: '#183328' }}>{w.masked_name}</span>
                    <span style={{ color: '#eadcc2' }}>·</span>
                    <span style={{ color: '#4d5f55' }}>{w.prize_description} 지급 완료</span>
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: '#e6f4ed', color: '#24493a' }}>완료</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
