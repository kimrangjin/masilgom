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
    description: ev ? `${ev.prize_description} × ${ev.winner_count}명 추첨! 마실곰 ${ev.product_name} 공구 구매인증 이벤트에 참여하세요.` : '',
  }
}

export default async function EventDetailPage({ params }: Params) {
  const ev = await getEvent(params.eventId)
  if (!ev) notFound()

  return (
    <div className="bg-white min-h-screen">
      {/* 상단 네비 */}
      <div style={{ background: '#183328' }} className="py-4">
        <div className="container-main flex items-center gap-3">
          <Link href="/event" className="text-xs font-bold hover:underline" style={{ color: '#8aad9d' }}>← 이벤트 목록</Link>
          <span className="text-xs" style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-xs font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
        </div>
      </div>

      <div className="container-main max-w-lg py-10">

        {/* 상품 이미지 */}
        {ev.product_image_url && (
          <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1.5px solid #eadcc2', background: '#f9f7f2' }}>
            <div className="relative w-full" style={{ height: 260 }}>
              <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain p-6" sizes="600px" />
            </div>
          </div>
        )}

        {/* 이벤트 제목 */}
        <div className="mb-5">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-2" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>{ev.product_name} 공구 구매인증 이벤트</h1>
        </div>

        {/* 경품 카드 */}
        <div className="rounded-2xl p-5 mb-6 flex items-center gap-4" style={{ background: '#183328' }}>
          {ev.prize_image_url && (
            <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 72, height: 72, background: '#fff' }}>
              <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain p-1.5" sizes="72px" />
            </div>
          )}
          <div>
            <p className="text-xs font-bold mb-1" style={{ color: '#8aad9d' }}>이벤트 참여 시 지급 예정</p>
            <p className="text-xl font-bold text-white">{ev.prize_description}</p>
            <p className="text-sm mt-0.5" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
          </div>
        </div>

        {/* 참여 현황 + 당첨자 */}
        <EventStatsSection eventId={ev.id} />

        {/* 구분선 */}
        <div className="my-8 border-t" style={{ borderColor: '#eadcc2' }} />

        {/* 참여 폼 */}
        <div className="mb-4">
          <h2 className="text-lg font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
          <p className="text-sm" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>
        </div>
        <EventEntryForm eventId={ev.id} productName={ev.product_name} />
      </div>
    </div>
  )
}