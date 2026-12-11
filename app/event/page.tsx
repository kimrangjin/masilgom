import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: '구매인증 이벤트 | 마실곰',
  description: '마실곰 공동구매 구매인증 이벤트에 참여하고 경품을 받아가세요!',
}
export const dynamic = 'force-dynamic'

interface EventItem {
  id: string
  product_name: string
  prize_description: string
  prize_image_url: string | null
  winner_count: number
}

export default async function EventListPage() {
  let events: EventItem[] = []
  let dbError: string | null = null
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('events')
      .select('id, product_name, prize_description, prize_image_url, winner_count')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    if (error) dbError = error.message
    events = data ?? []
  } catch (e) {
    dbError = String(e)
  }

  return (
    <div>
      <section style={{ background: '#183328' }} className="py-14">
        <div className="container-main text-center">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#f2b866' }}>MASILGOM EVENT</p>
          <h1 className="text-4xl font-bold text-white mb-3">구매인증 이벤트</h1>
          <p className="text-sm" style={{ color: '#8aad9d' }}>마실곰 공동구매 참여 후 구매인증을 남기고 경품을 받아가세요!</p>
        </div>
      </section>

      <section className="py-12" style={{ background: '#fff8ec' }}>
        <div className="container-main">
          {dbError && (
            <div className="mb-6 p-3 rounded-lg text-xs bg-red-50 text-red-600 max-w-2xl mx-auto">{dbError}</div>
          )}
          {events.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-5xl mb-4">🎁</p>
              <p className="font-bold text-lg mb-2" style={{ color: '#183328' }}>현재 진행 중인 이벤트가 없습니다</p>
              <p className="text-sm" style={{ color: '#8a9e96' }}>곧 새로운 이벤트로 찾아올게요!</p>
            </div>
          ) : (
            <div className="grid gap-6 max-w-2xl mx-auto">
              {events.map((event) => (
                <div key={event.id} className="rounded-2xl overflow-hidden" style={{ background: '#fff', border: '1px solid #eadcc2', boxShadow: '0 4px 20px rgba(24,51,40,0.08)' }}>
                  {event.prize_image_url && (
                    <div className="relative w-full" style={{ height: '220px', background: '#f9f7f0' }}>
                      <Image src={event.prize_image_url} alt={event.prize_description} fill className="object-contain p-4" sizes="100vw" />
                      <div className="absolute top-4 left-4">
                        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#f2b866', color: '#183328' }}>진행 중 🎉</span>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    {!event.prize_image_url && (
                      <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: '#e6f4ed', color: '#24493a' }}>진행 중 🎉</span>
                    )}
                    <h2 className="text-xl font-bold mb-1" style={{ color: '#183328' }}>{event.product_name} 공구</h2>
                    <p className="text-base mb-5" style={{ color: '#4d5f55' }}>
                      🎁 <strong>{event.prize_description}</strong> × {event.winner_count}명 추첨
                    </p>
                    <Link href={`/event/${event.id}`} className="block text-center py-3.5 rounded-xl font-bold text-sm transition-opacity hover:opacity-90" style={{ background: '#183328', color: '#f2b866' }}>
                      이벤트 참여하기 →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}