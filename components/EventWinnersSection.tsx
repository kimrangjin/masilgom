'use client'

import { useEffect, useState } from 'react'

interface Winner { number: number; name: string; paid: boolean; date: string }

const EXAMPLE_WINNERS: Winner[] = [
  { number: 1, name: '@daily_soo_life', paid: true, date: '12/1' },
  { number: 2, name: '@jiyeon.eats', paid: true, date: '12/2' },
  { number: 3, name: '@minji_foodlog', paid: false, date: '12/3' },
]

export default function EventWinnersSection({ eventId }: { eventId: string }) {
  const [winners, setWinners] = useState<Winner[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/event/winners/${eventId}`)
      .then(r => r.json())
      .then(d => setWinners(d.winners ?? []))
      .finally(() => setLoading(false))
  }, [eventId])

  const display = winners.length > 0 ? winners : EXAMPLE_WINNERS
  const isExample = winners.length === 0

  if (loading) return <div className="text-center py-4 text-sm" style={{ color: '#8a9e96' }}>불러오는 중...</div>

  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold" style={{ color: '#183328' }}>🏆 당첨자 명단</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>
          총 {display.length}명
        </span>
        {isExample && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#fff0d6', color: '#c47f00' }}>예시</span>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        {display.map(w => (
          <div key={w.number} className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{ background: '#f0faf4', border: '1px solid #b2dfc5' }}>
            <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{w.number}</span>
            <span className="text-sm font-bold" style={{ color: '#183328' }}>{w.name}</span>
            <span className="ml-auto text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0"
              style={w.paid
                ? { background: '#e8f5e9', color: '#2e7d32' }
                : { background: '#fff3cd', color: '#7d5a00' }}>
              {w.paid ? 'DM 발송 완료' : '🎫 쿠폰 당첨'}
            </span>
          </div>
        ))}
      </div>
      {isExample && (
        <p className="text-xs mt-2 text-center" style={{ color: '#b2bdb8' }}>※ 위 명단은 예시입니다. 실제 당첨자는 이벤트 종료 후 공개됩니다.</p>
      )}
    </div>
  )
}
