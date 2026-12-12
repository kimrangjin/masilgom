'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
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
  masked_phone: string | null
  pii_deleted: boolean
}

interface EventInfo {
  id: string
  product_name: string
  prize_description: string
  winner_count: number
  is_active: boolean
  status: string
  start_date: string | null
  end_date: string | null
}

export default function AdminEventDetailPage() {
  const router = useRouter()
  const params = useParams()
  const eventId = params.eventId as string

  const [eventInfo, setEventInfo] = useState<EventInfo | null>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [drawCount, setDrawCount] = useState(10)
  const [payDesc, setPayDesc] = useState('')
  const [payModalEntry, setPayModalEntry] = useState<Entry | null>(null)
  const [msg, setMsg] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [isSavingDate, setIsSavingDate] = useState(false)

  const toast = (text: string) => { setMsg(text); setTimeout(() => setMsg(''), 3500) }

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/admin/events/${eventId}`)
      if (res.status === 401) { router.push('/masilgom-manage'); return }
      const data = await res.json()
      setEventInfo(data.event ?? null)
      if (data.event?.start_date) setStartDate(data.event.start_date.slice(0, 10))
      if (data.event?.end_date) setEndDate(data.event.end_date.slice(0, 10))
      setEntries(Array.isArray(data.entries) ? data.entries : [])
    } finally { setIsLoading(false) }
  }, [eventId, router])

  useEffect(() => { fetchData() }, [fetchData])

  const handleDraw = async () => {
    if (!confirm(`비당첨자 중 랜덤 ${drawCount}명을 추첨하시겠습니까?`)) return
    const res = await fetch(`/api/admin/events/${eventId}/draw`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count: drawCount }),
    })
    const data = await res.json()
    if (res.ok) { toast(`✅ ${data.winner_count}명 추첨 완료!`); fetchData() }
    else toast(`❌ ${data.error}`)
  }

  const handlePaySubmit = async () => {
    if (!payModalEntry || !payDesc.trim()) return
    const res = await fetch(`/api/admin/events/${eventId}/pay`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: payModalEntry.id, prize_description: payDesc }),
    })
    const data = await res.json()
    if (res.ok) {
      toast(`✅ ${data.masked_name} · ${data.masked_phone ?? ''} 지급 완료 처리!`)
      setPayModalEntry(null); setPayDesc(''); fetchData()
    } else toast(`❌ ${data.error}`)
  }

  const handleSaveDates = async () => {
    setIsSavingDate(true)
    try {
      const body: Record<string, string | null> = {
        start_date: startDate ? new Date(startDate + 'T00:00:00+09:00').toISOString() : null,
        end_date: endDate ? new Date(endDate + 'T23:59:59+09:00').toISOString() : null,
      }
      const res = await fetch(`/api/admin/events/${eventId}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (res.ok) toast('✅ 응모기간 저장 완료!')
      else toast('❌ 저장 실패')
    } finally { setIsSavingDate(false) }
  }

  const handlePurge = async () => {
    if (!confirm('⚠️ 이 이벤트의 개인정보(이름·연락처·주문번호)를 영구 파기합니다.\n공개용 참여 건수와 마스킹된 지급 이력은 유지됩니다.\n계속하시겠습니까?')) return
    const res = await fetch(`/api/admin/events/${eventId}/purge`, { method: 'POST' })
    const data = await res.json()
    if (res.ok) { toast(`✅ ${data.deleted_count}건 개인정보 파기 완료`); fetchData() }
    else toast(`❌ ${data.error}`)
  }

  const total = entries.length
  const winners = entries.filter(e => e.is_winner).length
  const paid = entries.filter(e => e.prize_paid).length

  const downloadExcel = () => {
    const header = ['신청일시', '인스타계정명', '주문번호', '당첨여부', '지급완료']
    const rows = entries.map(e => [
      new Date(e.created_at).toLocaleString('ko-KR'),
      e.pii_deleted ? '(파기됨)' : (e.name ?? ''),
      e.pii_deleted ? '-' : (e.order_number ?? ''),
      e.is_winner ? '당첨' : '-',
      e.prize_paid ? '완료' : '-',
    ])
    const csv = [header, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `응모목록_${eventInfo?.product_name ?? eventId}_${new Date().toLocaleDateString('ko-KR').replace(/\./g, '').replace(/ /g, '')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <div className="flex gap-2 mb-2 flex-wrap">
            <Link href="/masilgom-manage/event" className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#fff8ec', color: '#183328', border: '1px solid #eadcc2' }}>← 이벤트 목록</Link>
            <a href={`/event/${eventId}`} target="_blank" rel="noopener noreferrer" className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>🎁 공개 페이지 ↗</a>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>
            {eventInfo ? `${eventInfo.product_name} 공구 이벤트` : '이벤트 관리'}
          </h1>
          {eventInfo && (
            <p className="text-sm mt-1" style={{ color: '#4d5f55' }}>🎁 {eventInfo.prize_description} × {eventInfo.winner_count}명 추첨</p>
          )}
        </div>
        <button onClick={handlePurge} className="text-xs border px-4 py-2 rounded-xl font-bold" style={{ borderColor: '#fca5a5', color: '#ef4444' }}>
          🗑️ 개인정보 파기
        </button>
      </div>

      {msg && (
        <div className="mb-4 px-4 py-3 rounded-xl text-sm font-bold" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>{msg}</div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[{ label: '총 응모', value: total }, { label: '추첨 당첨', value: winners }, { label: '지급 완료', value: paid }].map(({ label, value }) => (
          <div key={label} className="rounded-2xl px-4 py-5 text-center" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
            <p className="text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>{label}</p>
            <p className="text-2xl font-bold" style={{ color: '#183328' }}>{value}</p>
          </div>
        ))}
      </div>

      {/* 응모기간 설정 */}
      <div className="rounded-2xl px-6 py-5 mb-6" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
        <p className="font-bold text-sm mb-4" style={{ color: '#183328' }}>📅 응모기간 설정</p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 mb-4">
          <div>
            <label className="block text-xs font-bold mb-1.5" style={{ color: '#4d5f55' }}>시작일시</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none"
              style={{ borderColor: '#eadcc2', color: '#183328' }}
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1.5" style={{ color: '#4d5f55' }}>종료일</label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none"
              style={{ borderColor: '#eadcc2', color: '#183328' }}
            />
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={handleSaveDates} disabled={isSavingDate}
            className="px-5 py-2 rounded-xl font-bold text-sm disabled:opacity-40"
            style={{ background: '#183328', color: '#f2b866' }}>
            {isSavingDate ? '저장 중...' : '기간 저장'}
          </button>
          <p className="text-xs" style={{ color: '#8a9e96' }}>종료일시가 지나면 자동으로 추첨+진행완료 처리됩니다. (중복 이름·번호 1명만 추첨)</p>
        </div>
        {(eventInfo?.start_date || eventInfo?.end_date) && (
          <p className="text-xs mt-3 font-bold" style={{ color: '#24493a' }}>
            현재: {eventInfo.start_date ? new Date(eventInfo.start_date).toLocaleString('ko-KR') : '미설정'} ~ {eventInfo.end_date ? new Date(eventInfo.end_date).toLocaleString('ko-KR') : '미설정'}
          </p>
        )}
      </div>

      {/* 당첨자 명단 (쿠폰 발송용) */}
      {entries.filter(e => e.is_winner && !e.pii_deleted).length > 0 && (
        <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid #b2dfc5' }}>
          <div className="px-6 py-4 border-b" style={{ borderColor: '#b2dfc5', background: '#f0faf4' }}>
            <h2 className="font-bold" style={{ color: '#183328' }}>🏆 당첨자 명단 (쿠폰 발송용) — {entries.filter(e => e.is_winner && !e.pii_deleted).length}명</h2>
          </div>
          <div className="overflow-x-auto bg-white">
            <table className="w-full text-sm">
              <thead style={{ background: '#f9f7f0' }}>
                <tr>
                  {['#', '이름', '휴대전화', '지급상태'].map(h => (
                    <th key={h} className="text-left px-5 py-3 font-medium whitespace-nowrap" style={{ color: '#4d5f55' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.filter(e => e.is_winner && !e.pii_deleted).map((entry, i) => (
                  <tr key={entry.id} className="border-t" style={{ borderColor: '#f0faf4' }}>
                    <td className="px-5 py-3 text-xs font-bold" style={{ color: '#b2bdb8' }}>{i + 1}</td>
                    <td className="px-5 py-3 font-bold" style={{ color: '#183328' }}>{entry.name}</td>
                    <td className="px-5 py-3 font-mono text-sm" style={{ color: '#183328' }}>{entry.phone}</td>
                    <td className="px-5 py-3">
                      {entry.prize_paid
                        ? <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ background: '#e6f4ed', color: '#24493a' }}>지급완료</span>
                        : <button onClick={() => { setPayModalEntry(entry); setPayDesc(eventInfo?.prize_description ?? '') }}
                            className="text-xs border px-3 py-1.5 rounded-xl font-bold"
                            style={{ borderColor: '#24493a', color: '#24493a' }}>쿠폰 지급 처리</button>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="rounded-2xl px-6 py-5 mb-6 flex items-center gap-4 flex-wrap" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
        <span className="font-bold text-sm" style={{ color: '#183328' }}>🎲 랜덤 추첨</span>
        <div className="flex items-center gap-2">
          <input type="number" min={1} max={100} value={drawCount} onChange={e => setDrawCount(Number(e.target.value))} className="w-20 border rounded-xl px-3 py-2 text-sm text-center outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
          <span className="text-sm" style={{ color: '#4d5f55' }}>명</span>
        </div>
        <button onClick={handleDraw} className="px-5 py-2 rounded-xl font-bold text-sm" style={{ background: '#183328', color: '#f2b866' }}>추첨하기</button>
        <p className="text-xs" style={{ color: '#8a9e96' }}>이미 당첨된 항목 및 PII 파기 항목은 제외됩니다.</p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
        <div className="px-6 py-4 border-b flex items-center justify-between gap-3" style={{ borderColor: '#eadcc2' }}>
          <h2 className="font-bold" style={{ color: '#183328' }}>응모 목록 ({total}건)</h2>
          <button
            onClick={downloadExcel}
            disabled={entries.length === 0}
            className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl disabled:opacity-40"
            style={{ background: '#217346', color: '#fff' }}
          >
            📥 엑셀 다운로드
          </button>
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
                  {['신청일시', '이름', '연락처', '주문번호', '인증코드', '상태', '관리'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-medium whitespace-nowrap" style={{ color: '#4d5f55' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map(entry => (
                  <tr key={entry.id} className="border-t" style={{ borderColor: '#f0ebe0' }}>
                    <td className="px-4 py-3 whitespace-nowrap text-xs" style={{ color: '#8a9e96' }}>
                      {new Date(entry.created_at).toLocaleString('ko-KR', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: '#183328' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>(파기됨)</span> : entry.name}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#4d5f55' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>-</span> : entry.phone}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#4d5f55' }}>
                      {entry.pii_deleted ? <span style={{ color: '#ccc' }}>-</span> : entry.order_number}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: '#4d5f55' }}>{entry.kakao_code}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {entry.is_winner && <span className="text-xs px-2 py-0.5 rounded-full font-bold w-fit" style={{ background: '#fff8ec', color: '#e8a33d', border: '1px solid #f2b866' }}>당첨</span>}
                        {entry.prize_paid && <span className="text-xs px-2 py-0.5 rounded-full font-bold w-fit" style={{ background: '#e6f4ed', color: '#24493a' }}>지급완료</span>}
                        {entry.pii_deleted && <span className="text-xs px-2 py-0.5 rounded-full w-fit" style={{ background: '#f0ebe0', color: '#8a9e96' }}>파기</span>}
                        {!entry.is_winner && !entry.prize_paid && !entry.pii_deleted && <span className="text-xs px-2 py-0.5 rounded-full w-fit" style={{ background: '#f9f7f0', color: '#8a9e96' }}>대기</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {!entry.prize_paid && !entry.pii_deleted && (
                        <button onClick={() => { setPayModalEntry(entry); setPayDesc(eventInfo?.prize_description ?? '') }} className="text-xs border px-3 py-1.5 rounded-xl font-bold" style={{ borderColor: '#24493a', color: '#24493a' }}>
                          지급 처리
                        </button>
                      )}
                      {entry.prize_paid && entry.masked_name && (
                        <div className="text-xs" style={{ color: '#8a9e96' }}>
                          <div>{entry.masked_name}</div>
                          {entry.masked_phone && <div className="font-mono">{entry.masked_phone}</div>}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {payModalEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm" style={{ border: '1px solid #eadcc2' }}>
            <h3 className="font-bold text-lg mb-1" style={{ color: '#183328' }}>지급 완료 처리</h3>
            <p className="text-sm mb-4" style={{ color: '#4d5f55' }}>
              <strong>{payModalEntry.name}</strong>님에게 지급할 경품 내역을 입력하세요.<br />
              <span className="text-xs" style={{ color: '#8a9e96' }}>공개 페이지에 마스킹된 이름·전화번호와 함께 표시됩니다.</span>
            </p>
            <input
              type="text"
              value={payDesc}
              onChange={e => setPayDesc(e.target.value)}
              placeholder="예: 네이버페이 5,000원"
              className="w-full border rounded-xl px-4 py-3 text-sm mb-4 outline-none"
              style={{ borderColor: '#eadcc2', color: '#183328' }}
            />
            <div className="flex gap-2">
              <button onClick={() => { setPayModalEntry(null); setPayDesc('') }} className="flex-1 py-2.5 rounded-xl text-sm border font-bold" style={{ borderColor: '#eadcc2', color: '#4d5f55' }}>취소</button>
              <button onClick={handlePaySubmit} disabled={!payDesc.trim()} className="flex-1 py-2.5 rounded-xl text-sm font-bold disabled:opacity-40" style={{ background: '#183328', color: '#f2b866' }}>지급 완료</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
