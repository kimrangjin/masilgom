'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Entry {
  id: string
  name: string | null
  phone: string | null
  order_number: string | null
  kakao_code: string
  created_at: string
  is_winner: boolean
  prize_paid: boolean
  prize_description: string | null
  masked_name: string | null
  pii_deleted: boolean
}

export default function AdminEventPage() {
  const router = useRouter()
  const [entries, setEntries] = useState<Entry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [drawCount, setDrawCount] = useState(10)
  const [payId, setPayId] = useState('')
  const [payDesc, setPayDesc] = useState('')
  const [payModalEntry, setPayModalEntry] = useState<Entry | null>(null)
  const [msg, setMsg] = useState('')

  const toast = (text: string) => {
    setMsg(text)
    setTimeout(() => setMsg(''), 3000)
  }

  const fetchEntries = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/admin/event')
      if (res.status === 401) { router.push('/masilgom-manage'); return }
      const data = await res.json()
      setEntries(Array.isArray(data) ? data : [])
    } finally {
      setIsLoading(false)
    }
  }, [router])

  useEffect(() => { fetchEntries() }, [fetchEntries])

  const handleDraw = async () => {
    if (!confirm(`비당첨자 중 랜덤 ${drawCount}명을 추첨하시겠습니까?`)) return
    const res = await fetch('/api/admin/event/draw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count: drawCount }),
    })
    const data = await res.json()
    if (res.ok) {
      toast(`✅ ${data.winner_count}명 추첨 완료!`)
      fetchEntries()
    } else {
      toast(`❌ ${data.error}`)
    }
  }

  const handlePaySubmit = async () => {
    if (!payModalEntry || !payDesc.trim()) return
    const res = await fetch('/api/admin/event/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: payModalEntry.id, prize_description: payDesc }),
    })
    const data = await res.json()
    if (res.ok) {
      toast(`✅ ${data.masked_name} · 지급 완료 처리!`)
      setPayModalEntry(null)
      setPayDesc('')
      fetchEntries()
    } else {
      toast(`❌ ${data.error}`)
    }
  }

  const handlePurge = async () => {
    if (!confirm('⚠️ 개인정보(이름·연락처·주문번호)를 영구 파기합니다.\n공개용 참여 건수와 마스킹된 지급 이력은 유지됩니다.\n계속하시겠습니까?')) return
    const res = await fetch('/api/admin/event/purge', { method: 'POST' })
    const data = await res.json()
    if (res.ok) {
      toast(`✅ 개인정보 파기 완료`)
      fetchEntries()
    } else {
      toast(`❌ ${data.error}`)
    }
  }

  const total = entries.length
  const winners = entries.filter((e) => e.is_winner).length
  const paid = entries.filter((e) => e.prize_paid).length

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>구매인증 이벤트 관리</h1>
          <div className="flex gap-2 mt-2 flex-wrap">
            <Link href="/masilgom-manage/dashboard" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#fff8ec', color: '#183328', border: '1px solid #eadcc2' }}>
              ← 대시보드
            </Link>
            <a href="/event" target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>
              🎁 공개 이벤트 페이지
            </a>
          </div>
        </div>

        {/* 개인정보 파기 */}
        <button
          onClick={handlePurge}
          className="text-xs border px-4 py-2 rounded-xl font-bold transition-colors hover:bg-red-50"
          style={{ borderColor: '#fca5a5', color: '#ef4444' }}
        >
          🗑️ 개인정보 일괄 파기
        </button>
      </div>

      {/* 토스트 */}
      {msg && (
        <div className="mb-4 px-4 py-3 rounded-xl text-sm font-bold" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>
          {msg}
        </div>
      )}

      {/* 통계 카드 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: '총 응모', value: total },
          { label: '추첨 당첨', value: winners },
          { label: '지급 완료', value: paid },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-2xl px-4 py-5 text-center" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
            <p className="text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>{label}</p>
            <p className="text-2xl font-bold" style={{ color: '#183328' }}>{value}</p>
          </div>
        ))}
      </div>

      {/* 추첨 도구 */}
      <div className="rounded-2xl px-6 py-5 mb-6 flex items-center gap-4 flex-wrap" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
        <span className="font-bold text-sm" style={{ color: '#183328' }}>🎲 랜덤 추첨</span>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={100}
            value={drawCount}
            onChange={(e) => setDrawCount(Number(e.target.value))}
            className="w-20 border rounded-xl px-3 py-2 text-sm text-center"
            style={{ borderColor: '#eadcc2', color: '#183328' }}
          />
          <span className="text-sm" style={{ color: '#4d5f55' }}>명</span>
        </div>
        <button
          onClick={handleDraw}
          className="px-5 py-2 rounded-xl font-bold text-sm transition-opacity hover:opacity-90"
          style={{ background: '#183328', color: '#f2b866' }}
        >
          추첨하기
        </button>
        <p className="text-xs" style={{ color: '#8a9e96' }}>이미 당첨된 항목 및 PII 파기 항목은 제외됩니다.</p>
      </div>

      {/* 응모 목록 */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: '#eadcc2' }}>
          <h2 className="font-bold" style={{ color: '#183328' }}>응모 목록 ({total}건)</h2>
        </div>

        {isLoading ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>불러오는 중...</div>
        ) : entries.length === 0 ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>아직 응모 내역이 없습니다.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: '#f9f7f0' }}>
                <tr>
                  {['신청일시', '이름', '연락처', '주문번호', '인증코드', '상태', '관리'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-medium whitespace-nowrap" style={{ color: '#4d5f55' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t hover:bg-gray-50/50" style={{ borderColor: '#f0ebe0' }}>
                    <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: '#8a9e96' }}>
                      {new Date(entry.created_at).toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: '#183328' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>(파기됨)</span> : entry.name}
                    </td>
                    <td className="px-4 py-3" style={{ color: '#4d5f55' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>-</span> : entry.phone}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#4d5f55' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>-</span> : entry.order_number}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: '#4d5f55' }}>{entry.kakao_code}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {entry.is_winner && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-bold w-fit" style={{ background: '#fff8ec', color: '#e8a33d', border: '1px solid #f2b866' }}>당첨</span>
                        )}
                        {entry.prize_paid && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-bold w-fit" style={{ background: '#e6f4ed', color: '#24493a' }}>
                            지급완료
                          </span>
                        )}
                        {entry.pii_deleted && (
                          <span className="text-xs px-2 py-0.5 rounded-full w-fit" style={{ background: '#f0ebe0', color: '#8a9e96' }}>파기</span>
                        )}
                        {!entry.is_winner && !entry.prize_paid && !entry.pii_deleted && (
                          <span className="text-xs px-2 py-0.5 rounded-full w-fit" style={{ background: '#f9f7f0', color: '#8a9e96' }}>대기</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {!entry.prize_paid && !entry.pii_deleted && (
                        <button
                          onClick={() => setPayModalEntry(entry)}
                          className="text-xs border px-3 py-1.5 rounded-xl font-bold transition-colors hover:opacity-80"
                          style={{ borderColor: '#24493a', color: '#24493a' }}
                        >
                          지급 완료 처리
                        </button>
                      )}
                      {entry.prize_paid && entry.prize_description && (
                        <span className="text-xs" style={{ color: '#8a9e96' }}>{entry.prize_description}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 지급 완료 모달 */}
      {payModalEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm" style={{ border: '1px solid #eadcc2' }}>
            <h3 className="font-bold text-lg mb-1" style={{ color: '#183328' }}>지급 완료 처리</h3>
            <p className="text-sm mb-4" style={{ color: '#4d5f55' }}>
              <strong>{payModalEntry.name}</strong>님에게 지급할 경품 내역을 입력하세요.<br />
              <span className="text-xs" style={{ color: '#8a9e96' }}>공개 페이지에 "김** · {'{경품내역}'} 지급 완료" 형식으로 표시됩니다.</span>
            </p>
            <input
              type="text"
              value={payDesc}
              onChange={(e) => setPayDesc(e.target.value)}
              placeholder="예: 네이버페이 5,000원"
              className="w-full border rounded-xl px-4 py-3 text-sm mb-4"
              style={{ borderColor: '#eadcc2', color: '#183328' }}
            />
            <div className="flex gap-2">
              <button
                onClick={() => { setPayModalEntry(null); setPayDesc('') }}
                className="flex-1 py-2.5 rounded-xl text-sm border font-bold"
                style={{ borderColor: '#eadcc2', color: '#4d5f55' }}
              >
                취소
              </button>
              <button
                onClick={handlePaySubmit}
                disabled={!payDesc.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold disabled:opacity-40"
                style={{ background: '#183328', color: '#f2b866' }}
              >
                지급 완료
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
