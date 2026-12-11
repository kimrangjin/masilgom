import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import EventEntryForm from '@/components/EventEntryForm'
import EventStatsSection from '@/components/EventStatsSection'
import EventParticipantsSection from '@/components/EventParticipantsSection'

export const dynamic = 'force-dynamic'

interface Params { params: { eventId: string } }

async function getEvent(eventId: string) {
  try {
    const supabase = createClient()
    const { data } = await supabase
      .from('events')
      .select('id, product_name, product_image_url, prize_description, prize_image_url, winner_count, is_active')
      .eq('id', eventId)
      .eq('is_active', true)
      .single()
    return data
  } catch { return null }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const ev = await getEvent(params.eventId)
  return {
    title: ev ? `${ev.product_name} 구매인증 이벤트 | 마실곰` : '이벤트 | 마실곰',
    description: ev ? `${ev.prize_description} × ${ev.winner_count}명 추첨!` : '',
  }
}

export default async function EventDetailPage({ params }: Params) {
  const ev = await getEvent(params.eventId)
  if (!ev) notFound()

  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* 상단 네비 */}
      <div style={{ background: '#183328' }} className="py-4 flex-shrink-0">
        <div className="px-10 flex items-center gap-3">
          <Link href="/event" className="text-sm font-bold hover:underline" style={{ color: '#8aad9d' }}>← 이벤트 목록</Link>
          <span style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-sm font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
          <span className="ml-auto text-sm font-bold px-3 py-1 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
        </div>
      </div>

      {/* 2분할 — 각 열이 남은 높이를 꽉 채움 */}
      <div className="flex flex-col lg:flex-row flex-1">

        {/* ── 왼쪽: 상품 + 경품 ── */}
        <div className="flex-1 flex flex-col p-14 gap-5" style={{ background: '#f9f7f2', borderRight: '1px solid #eadcc2' }}>

          {/* 상품 이미지 카드 — flex-1로 남은 공간 채움 */}
          <div className="flex-1 rounded-3xl flex flex-col overflow-hidden" style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.07)' }}>
            <div className="relative w-full" style={{ height: 220 }}>
              {ev.product_image_url ? (
                <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain p-10" sizes="700px" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl">🛍️</span>
                </div>
              )}
            </div>
            <div className="px-7 py-5 border-t" style={{ borderColor: '#f0ebe0' }}>
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <h1 className="text-3xl font-bold" style={{ color: '#183328' }}>{ev.product_name}</h1>
            </div>
          </div>

          {/* 경품 카드 */}
          <div className="flex-shrink-0 rounded-3xl p-6 flex items-center gap-5" style={{ background: '#183328', boxShadow: '0 4px 24px rgba(24,51,40,0.2)' }}>
            {ev.prize_image_url ? (
              <div className="relative flex-shrink-0 rounded-2xl overflow-hidden" style={{ width: 90, height: 90, background: '#fff' }}>
                <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain p-2" sizes="90px" />
              </div>
            ) : (
              <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-4xl" style={{ width: 90, height: 90, background: 'rgba(255,255,255,0.1)' }}>🎁</div>
            )}
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#8aad9d' }}>구매인증 시 지급 예정</p>
              <p className="text-2xl font-bold text-white mb-0.5">{ev.prize_description}</p>
              <p className="text-sm font-bold" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
            </div>
          </div>

          {/* 참여 현황 */}
          <div className="flex-shrink-0">
            <EventStatsSection eventId={ev.id} />
          </div>
        </div>

        {/* ── 오른쪽: 참여 폼 — 전체 높이 채움 ── */}
        <div className="flex-1 flex flex-col p-14" style={{ background: '#fff' }}>
          <h2 className="text-2xl font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
          <p className="text-sm mb-7" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>
          <EventEntryForm eventId={ev.id} productName={ev.product_name} />
          <EventParticipantsSection eventId={ev.id} />
        </div>

      </div>
    </div>
  )
}