import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/admin'
import EventEntryForm from '@/components/EventEntryForm'
import EventStatsSection from '@/components/EventStatsSection'

interface Params { params: { eventId: string } }

async function getEvent(eventId: string) {
  try {
    const supabase = createAdminClient()
    const { data } = await supabase
      .from('events')
      .select('id, product_name, prize_description, prize_image_url, winner_count, is_active')
      .eq('id', eventId)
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

  if (!ev.is_active) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🎁</p>
          <p className="text-xl font-bold mb-2" style={{ color: '#183328' }}>이벤트가 종료되었습니다</p>
          <Link href="/event" className="text-sm underline" style={{ color: '#8a9e96' }}>다른 이벤트 보기</Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* 히어로 */}
      <section style={{ background: '#183328' }} className="py-10">
        <div className="container-main text-center">
          <Link href="/event" className="inline-block text-xs mb-4 hover:underline" style={{ color: '#8aad9d' }}>← 이벤트 목록</Link>
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#f2b866' }}>MASILGOM EVENT</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {ev.product_name} 구매인증 이벤트
          </h1>
        </div>
      </section>

      {/* 경품 디스플레이 */}
      <section className="py-10" style={{ background: '#fff8ec', borderBottom: '1px solid #eadcc2' }}>
        <div className="container-main">
          <div className="max-w-sm mx-auto text-center">
            <p className="text-xs font-bold tracking-widest uppercase mb-5" style={{ color: '#e8a33d' }}>이벤트 참여 시 지급 예정</p>
            {ev.prize_image_url ? (
              <div className="relative rounded-2xl overflow-hidden mx-auto mb-6" style={{ width: '100%', maxWidth: '320px', height: '240px', background: '#fff', border: '1px solid #eadcc2', boxShadow: '0 8px 32px rgba(24,51,40,0.12)' }}>
                <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain p-4" sizes="320px" />
              </div>
            ) : (
              <div className="rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ width: '100%', maxWidth: '320px', height: '200px', background: '#fff', border: '1px solid #eadcc2' }}>
                <span className="text-6xl">🎁</span>
              </div>
            )}
            <div className="inline-block rounded-2xl px-8 py-5" style={{ background: '#183328' }}>
              <p className="text-2xl font-bold text-white mb-1">{ev.prize_description}</p>
              <p className="text-sm" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
            </div>
          </div>
        </div>
      </section>

      {/* 참여 현황 + 당첨자 */}
      <EventStatsSection eventId={ev.id} />

      {/* 참여 폼 */}
      <section className="py-12">
        <div className="container-main">
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
              <p className="text-sm mt-1" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>
            </div>
            <div className="rounded-2xl p-6 md:p-8" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
              <EventEntryForm eventId={ev.id} productName={ev.product_name} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
