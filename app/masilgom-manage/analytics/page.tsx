'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface DailyRow { date: string; count: number }
interface PageRow { path: string; count: number }
interface AnalyticsData { daily: DailyRow[]; pages: PageRow[]; total: number }

export default function AnalyticsPage() {
  const router = useRouter()
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [days, setDays] = useState(14)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    setErrorMsg(null)
    fetch(`/api/admin/analytics?days=${days}`)
      .then(async (r) => {
        if (r.status === 401) { router.push('/masilgom-manage'); return null }
        const json = await r.json()
        if (!r.ok || json.error) {
          setErrorMsg(json.error ?? `HTTP ${r.status}`)
          return null
        }
        return json
      })
      .then((d) => { if (d) setData(d) })
      .catch((e) => setErrorMsg(e.message))
      .finally(() => setIsLoading(false))
  }, [days, router])

  const maxCount = data ? Math.max(...data.daily.map((d) => d.count), 1) : 1
  const today = new Date().toISOString().slice(0, 10)
  const todayCount = data?.daily.find((d) => d.date === today)?.count ?? 0

  const formatDate = (d: string) => {
    const [, m, day] = d.split('-')
    return `${Number(m)}/${Number(day)}`
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>방문 통계</h1>
          <p className="text-sm mt-1" style={{ color: '#4d5f55' }}>홈페이지 일별 방문자 현황</p>
        </div>
        <Link href="/masilgom-manage/dashboard"
          className="text-sm border px-4 py-2 rounded-lg transition-colors hover:opacity-80"
          style={{ borderColor: '#eadcc2', color: '#4d5f55' }}>
          ← 대시보드
        </Link>
      </div>

      {/* 기간 선택 */}
      <div className="flex gap-2 mb-6">
        {[7, 14, 30].map((d) => (
          <button key={d} onClick={() => setDays(d)}
            className="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
            style={days === d
              ? { background: '#183328', color: 'white' }
              : { background: '#f9f7f0', color: '#4d5f55' }}>
            최근 {d}일
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="text-center py-16" style={{ color: '#8a9e96' }}>불러오는 중...</div>
      ) : errorMsg ? (
        <div className="rounded-2xl border p-6" style={{ borderColor: '#fca5a5', background: '#fff5f5' }}>
          <p className="font-bold text-sm mb-1" style={{ color: '#ef4444' }}>데이터를 불러오지 못했어요</p>
          <p className="text-xs font-mono" style={{ color: '#b91c1c' }}>{errorMsg}</p>
          <p className="text-xs mt-3" style={{ color: '#6b7280' }}>Supabase에 page_views 테이블이 생성됐는지 확인해 주세요.</p>
        </div>
      ) : !data ? null : (
        <>
          {/* 요약 카드 */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border p-5" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#8a9e96' }}>오늘 방문</p>
              <p className="text-3xl font-bold" style={{ color: '#183328' }}>{todayCount}</p>
              <p className="text-xs mt-1" style={{ color: '#8a9e96' }}>페이지뷰</p>
            </div>
            <div className="rounded-2xl border p-5" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#8a9e96' }}>{days}일 합계</p>
              <p className="text-3xl font-bold" style={{ color: '#183328' }}>{data.total}</p>
              <p className="text-xs mt-1" style={{ color: '#8a9e96' }}>총 페이지뷰</p>
            </div>
          </div>

          {/* 일별 막대 차트 */}
          <div className="rounded-2xl border p-6 mb-6" style={{ borderColor: '#eadcc2' }}>
            <h2 className="font-bold mb-4 text-sm" style={{ color: '#183328' }}>일별 방문수</h2>
            {data.daily.length === 0 ? (
              <p className="text-center py-8 text-sm" style={{ color: '#8a9e96' }}>아직 데이터가 없습니다.</p>
            ) : (
              <div className="flex items-end gap-1.5" style={{ height: 140 }}>
                {data.daily.map((row) => {
                  const h = Math.max(4, Math.round((row.count / maxCount) * 120))
                  const isToday = row.date === today
                  return (
                    <div key={row.date} className="flex flex-col items-center flex-1 min-w-0">
                      <span className="text-xs mb-1 font-medium" style={{ color: '#183328' }}>
                        {row.count}
                      </span>
                      <div
                        style={{
                          height: h,
                          width: '100%',
                          borderRadius: 4,
                          background: isToday ? '#183328' : '#b2d8c4',
                        }}
                        title={`${row.date}: ${row.count}회`}
                      />
                      <span className="text-xs mt-1 truncate w-full text-center" style={{ color: '#8a9e96', fontSize: 10 }}>
                        {formatDate(row.date)}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* 페이지별 조회수 */}
          <div className="rounded-2xl border p-6" style={{ borderColor: '#eadcc2' }}>
            <h2 className="font-bold mb-4 text-sm" style={{ color: '#183328' }}>페이지별 조회수 (상위 10)</h2>
            {data.pages.length === 0 ? (
              <p className="text-center py-8 text-sm" style={{ color: '#8a9e96' }}>아직 데이터가 없습니다.</p>
            ) : (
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
            )}
          </div>
        </>
      )}
    </div>
  )
}
