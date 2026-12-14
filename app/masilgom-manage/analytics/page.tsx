'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface DailyRow { date: string; count: number }
interface PageRow { path: string; count: number }
interface AnalyticsData { daily: DailyRow[]; pages: PageRow[]; total: number }

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate()
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month - 1, 1).getDay() // 0=일
}

function kstToday() {
  const kst = new Date(Date.now() + 9 * 60 * 60 * 1000)
  return kst.toISOString().slice(0, 10)
}

export default function AnalyticsPage() {
  const router = useRouter()

  const todayStr = kstToday()
  const [year, setYear] = useState(() => Number(todayStr.slice(0, 4)))
  const [month, setMonth] = useState(() => Number(todayStr.slice(5, 7)))
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setErrorMsg(null)
    const mm = String(month).padStart(2, '0')
    const daysInMonth = getDaysInMonth(year, month)
    const start = `${year}-${mm}-01`
    const end = `${year}-${mm}-${String(daysInMonth).padStart(2, '0')}`
    fetch(`/api/admin/analytics?start=${start}&end=${end}`)
      .then(async (r) => {
        if (r.status === 401) { router.push('/masilgom-manage'); return null }
        const json = await r.json()
        if (!r.ok || json.error) { setErrorMsg(json.error ?? `HTTP ${r.status}`); return null }
        return json
      })
      .then((d) => { if (d) setData(d) })
      .catch((e) => setErrorMsg(e.message))
      .finally(() => setIsLoading(false))
  }, [year, month, router])

  const dailyMap = new Map<string, number>(data?.daily.map(d => [d.date, d.count]) ?? [])
  const todayCount = dailyMap.get(todayStr) ?? 0
  const maxCount = Math.max(...Array.from(dailyMap.values()), 1)

  const currentYM = `${Number(todayStr.slice(0, 4))}-${Number(todayStr.slice(5, 7))}`
  const selectedYM = `${year}-${month}`
  const isCurrentMonth = currentYM === selectedYM

  const prevMonth = () => {
    if (month === 1) { setYear(y => y - 1); setMonth(12) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (isCurrentMonth) return
    if (month === 12) { setYear(y => y + 1); setMonth(1) }
    else setMonth(m => m + 1)
  }

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfWeek(year, month)
  const cells: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

  const weekDays = ['일', '월', '화', '수', '목', '금', '토']

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>방문 통계</h1>
          <p className="text-sm mt-1" style={{ color: '#4d5f55' }}>홈페이지 일별 방문자 현황</p>
        </div>
        <Link href="/masilgom-manage/dashboard"
          className="text-sm border px-4 py-2 rounded-lg hover:opacity-80"
          style={{ borderColor: '#eadcc2', color: '#4d5f55' }}>
          ← 대시보드
        </Link>
      </div>

      {isLoading ? (
        <div className="text-center py-16" style={{ color: '#8a9e96' }}>불러오는 중...</div>
      ) : errorMsg ? (
        <div className="rounded-2xl border p-6" style={{ borderColor: '#fca5a5', background: '#fff5f5' }}>
          <p className="font-bold text-sm mb-1" style={{ color: '#ef4444' }}>데이터를 불러오지 못했어요</p>
          <p className="text-xs font-mono" style={{ color: '#b91c1c' }}>{errorMsg}</p>
        </div>
      ) : (
        <>
          {/* 요약 카드 */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border p-5" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#8a9e96' }}>오늘 방문</p>
              <p className="text-3xl font-bold" style={{ color: '#183328' }}>{todayCount}</p>
              <p className="text-xs mt-1" style={{ color: '#8a9e96' }}>페이지뷰</p>
            </div>
            <div className="rounded-2xl border p-5" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#8a9e96' }}>{year}년 {month}월 합계</p>
              <p className="text-3xl font-bold" style={{ color: '#183328' }}>{data?.total ?? 0}</p>
              <p className="text-xs mt-1" style={{ color: '#8a9e96' }}>총 페이지뷰</p>
            </div>
          </div>

          {/* 캘린더 */}
          <div className="rounded-2xl border p-5 mb-6" style={{ borderColor: '#eadcc2' }}>
            {/* 월 네비게이션 */}
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:opacity-70 text-lg"
                style={{ color: '#4d5f55' }}>‹</button>
              <h2 className="font-bold text-sm" style={{ color: '#183328' }}>{year}년 {month}월</h2>
              <button onClick={nextMonth} disabled={isCurrentMonth}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:opacity-70 disabled:opacity-25 text-lg"
                style={{ color: '#4d5f55' }}>›</button>
            </div>

            {/* 요일 헤더 */}
            <div className="grid grid-cols-7 mb-1">
              {weekDays.map((d, i) => (
                <div key={d} className="text-center text-xs font-medium py-1"
                  style={{ color: i === 0 ? '#ef9999' : i === 6 ? '#99aef9' : '#8a9e96' }}>{d}</div>
              ))}
            </div>

            {/* 날짜 셀 */}
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, i) => {
                if (day === null) return <div key={`e-${i}`} />
                const mm = String(month).padStart(2, '0')
                const dd = String(day).padStart(2, '0')
                const dateStr = `${year}-${mm}-${dd}`
                const count = dailyMap.get(dateStr) ?? 0
                const isToday = dateStr === todayStr
                const isFuture = dateStr > todayStr
                const intensity = count > 0 ? Math.max(0.2, count / maxCount) : 0
                const dow = (firstDay + day - 1) % 7

                return (
                  <div key={day}
                    className="rounded-xl flex flex-col items-center justify-center py-2 px-1"
                    style={{
                      minHeight: 54,
                      background: isToday
                        ? '#183328'
                        : count > 0
                        ? `rgba(178,216,196,${intensity})`
                        : 'transparent',
                    }}>
                    <span className="text-xs font-semibold leading-none" style={{
                      color: isToday ? 'white'
                        : isFuture ? '#d5e0dc'
                        : dow === 0 ? '#c0524e'
                        : dow === 6 ? '#5a74c8'
                        : '#183328',
                    }}>{day}</span>
                    {!isFuture && (
                      <span className="mt-1 font-bold leading-none" style={{
                        fontSize: 11,
                        color: isToday ? 'rgba(255,255,255,0.85)' : count > 0 ? '#1a5c3a' : '#c8d8d2',
                      }}>{count}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 페이지별 조회수 */}
          {data && data.pages.length > 0 && (
            <div className="rounded-2xl border p-5" style={{ borderColor: '#eadcc2' }}>
              <h2 className="font-bold mb-4 text-sm" style={{ color: '#183328' }}>페이지별 조회수 (상위 10)</h2>
              <div className="flex flex-col gap-2">
                {data.pages.map((row) => {
                  const pct = Math.round((row.count / (data.pages[0]?.count || 1)) * 100)
                  return (
                    <div key={row.path} className="flex items-center gap-3">
                      <span className="text-sm font-mono flex-1 truncate" style={{ color: '#183328' }}>{row.path}</span>
                      <div className="flex items-center gap-2" style={{ width: 160, flexShrink: 0 }}>
                        <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: '#f0ebe0' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: '#183328', borderRadius: 999 }} />
                        </div>
                        <span className="text-xs font-medium" style={{ color: '#183328', minWidth: 28, textAlign: 'right' }}>
                          {row.count}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
