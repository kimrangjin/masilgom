import Link from 'next/link'
import Image from 'next/image'
import { createAdminClient } from '@/lib/supabase/admin'

interface Winner {
  masked_name: string
  masked_phone: string | null
  prize_description: string
}

interface EventWithStats {
  event_id: string
  product_name: string
  prize_description: string
  prize_image_url: string | null
  winner_count: number
  total_entries: number
  paid_winners: Winner[]
}

export default async function HomeEventSection() {
  let events: EventWithStats[] = []
  try {
    const supabase = createAdminClient()
    const { data } = await supabase.rpc('get_all_events_public_stats')
    events = data ?? []
  } catch {}

  if (events.length === 0) return null

  return (
    <section className="py-12" style={{ background: '#fff8ec', borderTop: '1px solid #eadcc2' }}>
      <div className="container-main">
        <div className="text-center mb-8">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#e8a33d' }}>EVENT</p>
          <h2 className="text-2xl font-bold" style={{ color: '#183328' }}>구매인증 이벤트</h2>
          <p className="text-sm mt-2" style={{ color: '#4d5f55' }}>공구 구매 후 인증하고 경품을 받아가세요!</p>
        </div>

        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          {events.map((event) => (
            <div key={event.event_id} className="rounded-2xl overflow-hidden" style={{ background: '#fff', border: '1px solid #eadcc2', boxShadow: '0 2px 16px rgba(24,51,40,0.07)' }}>
              <div className="p-5 flex gap-4">
                {event.prize_image_url && (
                  <div className="flex-shrink-0 relative rounded-xl overflow-hidden" style={{ width: 80, height: 80, background: '#f9f7f0' }}>
                    <Image src={event.prize_image_url} alt={event.prize_description} fill className="object-cover" sizes="80px" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-1.5" style={{ background: '#e6f4ed', color: '#24493a' }}>진행 중</span>
                      <p className="font-bold" style={{ color: '#183328' }}>{event.product_name} 공구</p>
                      <p className="text-sm mt-0.5" style={{ color: '#4d5f55' }}>🎁 {event.prize_description} × {event.winner_count}명 추첨</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs" style={{ color: '#8a9e96' }}>참여</p>
                      <p className="text-xl font-bold" style={{ color: '#183328' }}>{event.total_entries}<span className="text-xs ml-0.5" style={{ color: '#8aad9d' }}>건</span></p>
                    </div>
                  </div>
                  {event.paid_winners.slice(0, 2).length > 0 && (
                    <div className="mt-2 flex flex-col gap-1">
                      {event.paid_winners.slice(0, 2).map((w, i) => (
                        <div key={i} className="text-xs flex items-center gap-1.5 rounded-lg px-2 py-1.5" style={{ background: '#f9f7f0' }}>
                          <span>🎉</span>
                          <span className="font-bold" style={{ color: '#183328' }}>{w.masked_name}</span>
                          {w.masked_phone && <span className="font-mono" style={{ color: '#4d5f55' }}>{w.masked_phone}</span>}
                          <span style={{ color: '#ccc' }}>·</span>
                          <span style={{ color: '#4d5f55' }}>{w.prize_description} 지급완료</span>
                          <span className="ml-auto font-bold" style={{ color: '#24493a' }}>✓</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link href={`/event/${event.event_id}`} className="block text-center py-3 rounded-xl font-bold text-sm transition-opacity hover:opacity-90" style={{ background: '#183328', color: '#f2b866' }}>
                  이벤트 참여하기 →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
