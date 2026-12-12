'use client'

import { useCallback, useEffect, useState } from 'react'

interface Item { number: number; name: string; date: string }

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

  if (loading) return <div className="text-center py-6 text-sm" style={{ color: '#8a9e96' }}>불러오는 중...</div>

  if (total === 0) return null

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {total}명</span>
      </div>

      <div className="flex flex-col gap-1.5">
        {items.map(item => (
          <div key={item.number} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
            <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{item.number}</span>
            <span className="text-sm font-bold" style={{ color: '#183328' }}>{item.name}</span>
            <span className="text-xs" style={{ color: '#8a9e96' }}>구매 인증 참여 완료</span>
            <span className="ml-auto text-xs flex-shrink-0" style={{ color: '#b2bdb8' }}>{item.date}</span>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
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
