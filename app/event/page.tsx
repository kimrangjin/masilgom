import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '공구 참여 혜택 | 마실곰',
  description: '마실곰 공구 상품을 구매하고 인증하면 경품을 드려요!',
}

interface EventStats {
  event_id: string
  product_name: string
  product_image_url: string | null
  prize_description: string
  prize_image_url: string | null
  winner_count: number
  total_entries: number
  status?: string
  start_date?: string | null
  end_date?: string | null
}

function formatDateRange(start?: string | null, end?: string | null) {
  const fmt = (d: string) => {
    const dt = new Date(d)
    return `${dt.getFullYear()}.${String(dt.getMonth() + 1).padStart(2, '0')}.${String(dt.getDate()).padStart(2, '0')}`
  }
  if (start && end) return `${fmt(start)} ~ ${fmt(end)}`
  if (start) return `${fmt(start)} ~`
  if (end) return `~ ${fmt(end)}`
  return null
}

export default async function EventListPage() {
  let events: EventStats[] = []
  let dbError: string | null = null
  try {
    const supabase = createClient()
    const { data: rpcData, error: rpcError } = await supabase.rpc('get_all_events_public_stats')
    const { data: statusData } = await supabase.from('events').select('id, status, start_date, end_date').neq('status', 'hidden')
    const statusMap: Record<string, string> = {}
    const dateMap: Record<string, { start_date: string | null; end_date: string | null }> = {}
    ;(statusData ?? []).forEach((e: { id: string; status: string; start_date: string | null; end_date: string | null }) => {
      statusMap[e.id] = e.status
      dateMap[e.id] = { start_date: e.start_date, end_date: e.end_date }
    })
    if (!rpcError && rpcData) {
      const raw = Array.isArray(rpcData) ? rpcData : JSON.parse(String(rpcData))
      events = raw.filter((e: EventStats) => statusMap[e.event_id] !== 'hidden')
                  .map((e: EventStats) => ({ ...e, status: statusMap[e.event_id] ?? 'active', ...dateMap[e.event_id] }))
    } else {
      const { data, error } = await supabase.from('events').select('id, product_name, product_image_url, prize_description, prize_image_url, winner_count, status, start_date, end_date').neq('status', 'hidden').order('created_at', { ascending: false })
      if (error) dbError = error.message
      else events = (data ?? []).map((e: { id: string; product_name: string; product_image_url: string | null; prize_description: string; prize_image_url: string | null; winner_count: number; status: string; start_date: string | null; end_date: string | null }) => ({ ...e, event_id: e.id, total_entries: 0 }))
    }
  } catch (e) { dbError = String(e) }

  return (
    <div>
      <section style={{ background: '#183328' }} className="py-8 md:py-10">
        <div className="container-main text-center px-4">
          <p className="text-xs md:text-sm font-bold tracking-widest uppercase mb-2" style={{ color: '#f2b866' }}>MASILGOM EVENT</p>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">공구 참여 혜택</h1>
          <p className="text-sm md:text-base" style={{ color: '#8aad9d' }}>마실곰 공구 상품을 구매하고 인증하면 경품을 드려요!</p>
        </div>
      </section>

      <section className="py-8 md:py-14 bg-white">
        <div className="container-main max-w-4xl px-4">
          {dbError && <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50">{dbError}</div>}
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
            <div className="px-5 md:px-10 py-4 md:py-6 border-b" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <h2 className="text-xl md:text-2xl font-bold" style={{ color: '#183328' }}>이벤트 목록 ({events.length + 1}개)</h2>
            </div>
            <div className="divide-y" style={{ borderColor: '#f0ebe0' }}>

              {/* ── 상단 고정 예시 이벤트: 마실곰 배터리 ── */}
              <div className="flex items-center gap-4 md:gap-8 px-5 md:px-10 py-5 md:py-8" style={{ background: '#fffdf6' }}>
                <div className="relative flex-shrink-0 rounded-xl md:rounded-2xl overflow-hidden"
                  style={{ width: 80, height: 80, minWidth: 80, background: '#fff8e1', border: '1.5px solid #f2b866' }}>
                  <Image src="/images/masilgom-battery.webp" alt="마실곰 보조배터리" fill className="object-contain p-0.5" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="text-lg md:text-2xl font-bold" style={{ color: '#183328' }}>마실곰 꿀템 공구 구매 인증 이벤트</p>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full" style={{ background: '#fff3cd', color: '#7d5a00', border: '1px solid #f2b866' }}>👀 미리보기</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="relative flex-shrink-0 rounded overflow-hidden" style={{ width: 22, height: 22 }}>
                      <Image src="/images/naverpay-coupon.webp" alt="네이버페이" fill className="object-contain" sizes="22px" />
                    </div>
                    <p className="text-sm md:text-base font-bold" style={{ color: '#4d5f55' }}>네이버페이 3천원 &times; 10명</p>
                  </div>
                  <p className="text-xs md:text-sm mt-1" style={{ color: '#8a9e96' }}>
                    구매 이벤트 참여방법
                  </p>
                </div>
                <div className="flex flex-col md:flex-row items-end md:items-center gap-2 flex-shrink-0">
                  <span className="hidden md:inline text-sm font-bold px-3 py-1.5 rounded-full" style={{ background: '#e8f5e9', color: '#2e7d32' }}>진행 완료</span>
                  <Link href="/event/masilgom-battery"
                    className="text-sm md:text-base font-bold px-5 md:px-8 py-3 md:py-4 rounded-xl"
                    style={{ background: '#183328', color: '#f2b866' }}>참여하기 →</Link>
                </div>
              </div>

              {/* ── DB 이벤트 목록 ── */}
              {events.map(ev => {
                const isCompleted = ev.status === 'completed'
                return (
                <div key={ev.event_id} className="flex items-center gap-4 md:gap-8 px-5 md:px-10 py-5 md:py-8">
                  <div className="relative flex-shrink-0 rounded-xl md:rounded-2xl overflow-hidden"
                    style={{ width: 80, height: 80, minWidth: 80, background: '#fff8e1', border: '1.5px solid #f2b866' }}>
                    {ev.product_image_url
                      ? <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain p-1.5" sizes="80px" />
                      : <span className="absolute inset-0 flex items-center justify-center text-3xl">&#128717;</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg md:text-2xl font-bold" style={{ color: '#183328' }}>{ev.product_name}</p>
                    <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                      {ev.prize_image_url && (
                        <div className="relative flex-shrink-0 rounded overflow-hidden" style={{ width: 22, height: 22 }}>
                          <Image src={ev.prize_image_url} alt="경품" fill className="object-contain" sizes="22px" />
                        </div>
                      )}
                      <p className="text-sm md:text-base font-bold" style={{ color: '#4d5f55' }}>{ev.prize_description} &times; {ev.winner_count}명</p>
                    </div>
                    {formatDateRange(ev.start_date, ev.end_date) && (
                      <p className="text-sm md:text-base font-bold mt-1" style={{ color: '#4d5f55' }}>📅 {formatDateRange(ev.start_date, ev.end_date)}</p>
                    )}
                    <p className="text-xs md:text-sm mt-0.5" style={{ color: '#8a9e96' }}>&#128101; {ev.total_entries}명 참여 중</p>
                  </div>
                  <div className="flex flex-col md:flex-row items-end md:items-center gap-2 flex-shrink-0">
                    <span className="hidden md:inline text-sm font-bold px-3 py-1.5 rounded-full"
                      style={isCompleted
                        ? { background: '#e8f5e9', color: '#2e7d32' }
                        : { background: '#E0F4FF', color: '#0369A1' }}>
                      {isCompleted ? '진행 완료' : '진행 중'}
                    </span>
                    <Link href={`/event/${ev.event_id}`}
                      className="text-sm md:text-base font-bold px-5 md:px-8 py-3 md:py-4 rounded-xl"
                      style={{ background: '#183328', color: '#f2b866' }}>참여하기 →</Link>
                  </div>
                </div>
                )
              })}

              {events.length === 0 && (
                <div className="text-center py-10 px-4" style={{ color: '#8a9e96' }}>
                  <p className="text-sm">추가 이벤트가 준비 중입니다.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}