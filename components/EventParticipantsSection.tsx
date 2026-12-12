'use client'

import { useCallback, useEffect, useState } from 'react'

interface Item { number: number; name: string; date: string }

const EXAMPLE_ITEMS: Item[] = [
  { number: 1, name: '@daily_soo_life', date: '12/1' },
  { number: 2, name: '@jiyeon.eats', date: '12/1' },
  { number: 3, name: '@minji_foodlog', date: '12/2' },
  { number: 4, name: '@hana_kitchen', date: '12/2' },
  { number: 5, name: '@yoona_daily', date: '12/3' },
  { number: 6, name: '@jiyoung_log', date: '12/4' },
  { number: 7, name: '@sohee99', date: '12/4' },
  { number: 8, name: '@nara_home', date: '12/5' },
  { number: 9, name: '@hyunni_j', date: '12/5' },
  { number: 10, name: '@eunji_life', date: '12/6' },
]

export default function EventParticipantsSection({ eventId }: { eventId: string }) {
  const [items, setItems] = useState<Item[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  const fetchPage = useCallback(async (p: number) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/event/participants/${eventId}?page=${p}`)
      const data = await res.json()
      setItems(data.items ?? [])
      setTotal(data.total ?? 0)
      setPage(data.page ?? p)
      setTotalPages(data.totalPages ?? 1)
    } finally { setLoading(false) }
  }, [eventId])

  useEffect(() => { fetchPage(1) }, [fetchPage])

  const isExample = total === 0 && !loading
  const display = isExample ? EXAMPLE_ITEMS : items
  const displayTotal = isExample ? EXAMPLE_ITEMS.length : total

  if (loading) return <div className="text-center py-6 text-sm" style={{ color: '#8a9e96' }}>불러오는 중...</div>

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {displayTotal}명</span>
        {isExample && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#fff0d6', color: '#c47f00' }}>예시</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        {display.map(item => (
          <div key={item.number} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
            <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{item.number}</span>
            <span className="text-sm font-bold" style={{ color: '#183328' }}>{item.name}</span>
            <span className="text-xs" style={{ color: '#8a9e96' }}>구매 인증 참여 완료</span>
            <span className="ml-auto text-xs flex-shrink-0" style={{ color: '#b2bdb8' }}>{item.date}</span>
          </div>
        ))}
      </div>

      {isExample && (
        <p className="text-xs mt-2 text-center" style={{ color: '#b2bdb8' }}>※ 위 명단은 예시입니다.</p>
      )}

      {!isExample && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button onClick={() => fetchPage(page - 1)} disabled={page <= 1 || loading}
            className="px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-30"
            style={{ background: '#f9f7f0', color: '#183328', border: '1px solid #eadcc2' }}>‹ 이전</button>
          <span className="text-xs" style={{ color: '#8a9e96' }}>{page} / {totalPages}</span>
          <button onClick={() => fetchPage(page + 1)} disabled={page >= totalPages || loading}
            className="px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-30"
            style={{ background: '#f9f7f0', color: '#183328', border: '1px solid #eadcc2' }}>다음 ›</button>
        </div>
      )}
    </div>
  )
}
