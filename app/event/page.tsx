import type { Metadata } from 'next'
import EventEntryForm from '@/components/EventEntryForm'
import EventPublicStats from '@/components/EventPublicStats'

export const metadata: Metadata = {
  title: '구매인증 이벤트 | 마실곰',
  description: '마실곰 공동구매 구매인증 이벤트에 참여하고 경품을 받아가세요!',
}

export default function EventPage() {
  return (
    <div>
      {/* 헤더 */}
      <section style={{ background: '#183328' }} className="py-10">
        <div className="container-main text-center">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#f2b866' }}>
            MASILGOM EVENT
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            구매인증 이벤트
          </h1>
          <p className="text-sm" style={{ color: '#8aad9d' }}>
            마실곰 공동구매 참여 후 구매인증을 남기고 경품을 받아가세요!
          </p>
        </div>
      </section>

      {/* 참여 건수 & 지급 내역 */}
      <EventPublicStats />

      {/* 참여 폼 */}
      <section className="py-12">
        <div className="container-main">
          <div className="max-w-lg mx-auto">
            <div className="rounded-2xl p-6 md:p-8" style={{ background: '#fff', border: '1px solid #eadcc2' }}>
              <h2 className="text-lg font-bold mb-6" style={{ color: '#183328' }}>
                구매인증 참여하기
              </h2>
              <EventEntryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
