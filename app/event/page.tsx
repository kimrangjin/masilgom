import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: '공구 참여 혜택 | 마실곰',
  description: '마실곰 공구 구매인증 이벤트에 참여하고 경품을 받아가세요!',
}

interface EventStats {
  event_id: string
  product_name: string
  product_image_url: string | null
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
      const { data, error } = await supabase.from('events').select('id, product_name, product_image_url, prize_description, prize_image_url, winner_count').eq('is_active', true).order('created_at', { ascending: false })
      if (error) dbError = error.message
      else events = (data ?? []).map((e: { id: string; product_name: string; product_image_url: string | null; prize_description: string; prize_image_url: string | null; winner_count: number }) => ({ ...e, event_id: e.id, total_entries: 0 }))
    }
  } catch (e) { dbError = String(e) }

  return (
    <div>
      <section style={{ background: '#183328' }} className="py-20">
        <div className="container-main text-center">
          <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#f2b866' }}>MASILGOM EVENT</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">공구 참여 혜택</h1>
          <p className="text-base md:text-lg" style={{ color: '#8aad9d' }}>마실곰 공구 상품을 구매하고 인증하면 경품을 드려요!</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container-main max-w-4xl">
          {dbError && <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50">{dbError}</div>}
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
            <div className="px-8 py-5 border-b" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
              <h2 className="text-lg font-bold" style={{ color: '#183328' }}>이벤트 목록 ({events.length}개)</h2>
            </div>
            {events.length === 0 ? (
              <div className="text-center py-20" style={{ color: '#8a9e96' }}>
                <p className="text-5xl mb-4">🎁</p>
                <p className="text-lg font-bold">현재 진행 중인 이벤트가 없습니다</p>
                <p className="text-sm mt-2">곧 새로운 이벤트가 시작됩니다!</p>
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: '#f0ebe0' }}>
                {events.map(ev => (
                  <div key={ev.event_id} className="flex items-center gap-6 px-8 py-6">
                    {ev.product_image_url ? (
                      <div className="relative flex-shrink-0 rounded-2xl overflow-hidden" style={{ width: 90, height: 90, background: '#f9f7f2' }}>
                        <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain p-2" sizes="90px" />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-4xl" style={{ width: 90, height: 90, background: '#f9f7f2' }}>🛍️</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-lg font-bold truncate" style={{ color: '#183328' }}>{ev.product_name} 공구</p>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {ev.prize_image_url && (
                          <div className="relative flex-shrink-0 rounded overflow-hidden" style={{ width: 26, height: 26, background: '#f9f7f0' }}>
                            <Image src={ev.prize_image_url} alt="경품" fill className="object-contain" sizes="26px" />
                          </div>
                        )}
                        <p className="text-base font-bold" style={{ color: '#4d5f55' }}>{ev.prize_description} × {ev.winner_count}명</p>
                      </div>
                      <p className="text-sm mt-1" style={{ color: '#8a9e96' }}>👥 {ev.total_entries}명 참여 중</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-sm font-bold px-3 py-1.5 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
                      <Link href={`/event/${ev.event_id}`} className="text-sm font-bold px-6 py-3 rounded-xl" style={{ background: '#183328', color: '#f2b866' }}>참여하기 →</Link>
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