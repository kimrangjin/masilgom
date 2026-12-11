import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import EventEntryForm from '@/components/EventEntryForm'
import EventStatsSection from '@/components/EventStatsSection'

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
    <div className="min-h-screen" style={{ background: '#f9f7f2' }}>
      {/* 상단 네비 */}
      <div style={{ background: '#183328' }} className="py-3">
        <div className="container-main flex items-center gap-3">
          <Link href="/event" className="text-xs font-bold hover:underline flex items-center gap-1" style={{ color: '#8aad9d' }}>
            ← 이벤트 목록
          </Link>
          <span style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-xs font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
          <span className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
        </div>
      </div>

      <div className="container-main py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">

          {/* ── 왼쪽: 이미지 + 경품 정보 ── */}
          <div className="flex flex-col gap-5">

            {/* 상품 이미지 - flex-1로 남은 공간 채우기 */}
            <div className="flex-1 rounded-3xl overflow-hidden flex flex-col" style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.08)', minHeight: 340 }}>
              <div className="flex-1 relative" style={{ minHeight: 280 }}>
                {ev.product_image_url ? (
                  <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain p-8" sizes="600px" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl">🛍️</span>
                  </div>
                )}
              </div>
              <div className="px-7 pb-6 pt-3 border-t" style={{ borderColor: '#f0ebe0' }}>
                <p className="text-xs font-bold mb-0.5" style={{ color: '#8a9e96' }}>공구 상품</p>
                <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>{ev.product_name}</h1>
              </div>
            </div>

            {/* 경품 카드 */}
            <div className="rounded-3xl p-6 flex items-center gap-5" style={{ background: '#183328', boxShadow: '0 4px 24px rgba(24,51,40,0.18)' }}>
              {ev.prize_image_url ? (
                <div className="relative flex-shrink-0 rounded-2xl overflow-hidden" style={{ width: 100, height: 100, background: '#fff' }}>
                  <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain p-2" sizes="100px" />
                </div>
              ) : (
                <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-5xl" style={{ width: 100, height: 100, background: 'rgba(255,255,255,0.1)' }}>🎁</div>
              )}
              <div>
                <p className="text-xs font-bold mb-1.5" style={{ color: '#8aad9d' }}>구매인증 시 지급 예정</p>
                <p className="text-2xl font-bold text-white mb-1">{ev.prize_description}</p>
                <p className="text-base font-bold" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
              </div>
            </div>

            {/* 참여 현황 */}
            <EventStatsSection eventId={ev.id} />
          </div>

          {/* ── 오른쪽: 참여 폼 (h-full로 꽉 채우기) ── */}
          <div className="rounded-3xl p-8 md:p-10 h-full" style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.08)' }}>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
            <p className="text-sm mb-7" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>
            <EventEntryForm eventId={ev.id} productName={ev.product_name} />
          </div>

        </div>
      </div>
    </div>
  )
}