import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: '구매인증 이벤트 | 마실곰',
  description: '마실곰 공동구매 구매인증 이벤트에 참여하고 경품을 받아가세요!',
}
export const dynamic = 'force-dynamic'

interface EventStats {
  event_id: string
  product_name: string
  prize_description: string
  prize_image_url: string | null
  winner_count: number
  total_entries: number
}

export default async function EventListPage() {
  let events: EventStats[] = []
  let dbError: string | null = null
  try {
    const supabase = createClient()
    const { data: rpcData, error: rpcError } = await supabase.rpc('get_all_events_public_stats')
    if (!rpcError && rpcData) {
      events = Array.isArray(rpcData) ? rpcData : JSON.parse(String(rpcData))
    } else {
      const { data, error } = await supabase
        .from('events')
        .select('id, product_name, prize_description, prize_image_url, winner_count')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
      if (error) dbError = error.message
      events = (data ?? []).map((e: { id: string; product_name: string; prize_description: string; prize_image_url: string | null; winner_count: number }) => ({ ...e, event_id: e.id, total_entries: 0 }))
    }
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

      <section className="py-12 bg-white">
        <div className="container-main max-w-3xl">
          {dbError && (
            <div className="mb-4 p-3 rounded-lg text-xs bg-red-50 text-red-600">{dbError}</div>
          )}

          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
            <div className="px-6 py-4 border-b" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <h2 className="font-bold" style={{ color: '#183328' }}>이벤트 목록 ({events.length}개)</h2>
            </div>

            {events.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🎁</p>
                <p className="font-bold mb-1" style={{ color: '#183328' }}>현재 진행 중인 이벤트가 없습니다</p>
                <p className="text-sm" style={{ color: '#8a9e96' }}>곧 새로운 이벤트로 찾아올게요!</p>
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: '#f0ebe0' }}>
                {events.map((event) => (
                  <div key={event.event_id} className="flex items-center gap-4 px-6 py-4">
                    {event.prize_image_url ? (
                      <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 56, height: 56, background: '#f9f7f0' }}>
                        <Image src={event.prize_image_url} alt={event.prize_description} fill className="object-contain p-1" sizes="56px" />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 rounded-xl flex items-center justify-center text-2xl" style={{ width: 56, height: 56, background: '#f9f7f0' }}>🎁</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold" style={{ color: '#183328' }}>{event.product_name} 공구</p>
                      <p className="text-sm" style={{ color: '#4d5f55' }}>{event.prize_description} × {event.winner_count}명 추첨</p>
                      <p className="text-xs mt-0.5" style={{ color: '#8a9e96' }}>👥 {event.total_entries}명 참여 중</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full hidden sm:inline-block" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
                      <Link href={`/event/${event.event_id}`} className="text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap" style={{ background: '#183328', color: '#f2b866' }}>
                        참여하기 →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}