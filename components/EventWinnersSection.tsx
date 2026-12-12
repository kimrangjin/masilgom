'use client'

import { useEffect, useState } from 'react'

interface Winner { number: number; name: string; paid: boolean; date: string }

export default function EventWinnersSection({ eventId }: { eventId: string }) {
  const [winners, setWinners] = useState<Winner[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/event/winners/${eventId}`)
      .then(r => r.json())
      .then(d => setWinners(d.winners ?? []))
      .finally(() => setLoading(false))
  }, [eventId])

  if (loading) return <div className="text-center py-4 text-sm" style={{ color: '#8a9e96' }}>불러오는 중...</div>
  if (winners.length === 0) return null

  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold" style={{ color: '#183328' }}>🏆 당첨자 명단</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {winners.length}명</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {winners.map(w => (
          <div key={w.number} className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{ background: '#f0faf4', border: '1px solid #b2dfc5' }}>
            <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{w.number}</span>
            <span className="text-sm font-bold" style={{ color: '#183328' }}>{w.name}</span>
            <span className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0"
              style={w.paid
                ? { background: '#e8f5e9', color: '#2e7d32' }
                : { background: '#fff3cd', color: '#7d5a00' }}>
              {w.paid ? '지급완료' : '🎫 쿠폰 당첨'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
