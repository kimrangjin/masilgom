import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import EventEntryForm from '@/components/EventEntryForm'
import EventStatsSection from '@/components/EventStatsSection'
import EventParticipantsSection from '@/components/EventParticipantsSection'
import EventWinnersSection from '@/components/EventWinnersSection'

export const dynamic = 'force-dynamic'

interface Params { params: { eventId: string } }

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

async function getEvent(eventId: string) {
  try {
    const supabase = createClient()
    const { data } = await supabase
      .from('events')
      .select('id, product_name, product_image_url, prize_description, prize_image_url, winner_count, is_active, status, start_date, end_date')
      .eq('id', eventId)
      .neq('status', 'hidden')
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
      <div style={{ background: '#183328' }} className="py-3 flex-shrink-0">
        <div className="px-4 md:px-10 flex items-center gap-3">
          <Link href="/event" className="text-sm font-bold hover:underline" style={{ color: '#8aad9d' }}>&#8592; 이벤트 목록</Link>
          <span style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-sm font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
        </div>
      </div>

      {/* 2분할 — 모바일: 세로 / 데스크톱: 가로 */}
      <div className="flex flex-col lg:flex-row flex-1">

        {/* ── 왼쪽: 상품 + 경품 (데스크톱만) ── */}
        <div className="hidden lg:flex lg:w-[520px] flex-col p-10 gap-5 border-r sticky top-0 self-start"
          style={{ background: '#f9f7f2', borderColor: '#eadcc2' }}>
          <div className="rounded-3xl flex flex-col overflow-hidden"
            style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.07)' }}>
            <div className="relative" style={{ height: 400 }}>
              {ev.product_image_url ? (
                <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain" style={{ padding: '8%' }} sizes="520px" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">&#128717;</span>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t" style={{ borderColor: '#f0ebe0' }}>
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <h1 className="text-4xl font-bold" style={{ color: '#183328' }}>{ev.product_name}</h1>
            </div>
          </div>
          <div className="flex-shrink-0 rounded-3xl p-5 flex items-center gap-4"
            style={{ background: '#183328', boxShadow: '0 4px 24px rgba(24,51,40,0.2)' }}>
            {ev.prize_image_url ? (
              <div className="relative flex-shrink-0 rounded-2xl overflow-hidden" style={{ width: 80, height: 80, background: '#fff' }}>
                <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain p-2" sizes="80px" />
              </div>
            ) : (
              <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-3xl"
                style={{ width: 80, height: 80, background: 'rgba(255,255,255,0.1)' }}>&#127873;</div>
            )}
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#8aad9d' }}>구매인증 시 지급 예정</p>
              <p className="text-2xl font-bold text-white mb-0.5">{ev.prize_description}</p>
              <p className="text-sm font-bold" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
              {formatDateRange(ev.start_date, ev.end_date) && (
                <p className="text-sm font-bold mt-2" style={{ color: '#8aad9d' }}>📅 응모기간 {formatDateRange(ev.start_date, ev.end_date)}</p>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            <EventStatsSection eventId={ev.id} />
          </div>
        </div>

        {/* ── 오른쪽: 참여 폼 ── */}
        <div className="lg:flex-1 flex flex-col" style={{ background: '#fff' }}>

          {/* 모바일 전용: 상품 카드 */}
          <div className="lg:hidden" style={{ background: '#f9f7f2', borderBottom: '1px solid #eadcc2' }}>
            {/* 상품 이미지 */}
            <div className="relative" style={{ height: 240, background: '#fff', borderBottom: '1px solid #eadcc2' }}>
              {ev.product_image_url ? (
                <Image src={ev.product_image_url} alt={ev.product_name} fill className="object-contain" style={{ padding: '5%' }} sizes="100vw" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-6xl">&#128717;</div>
              )}
            </div>
            {/* 이벤트 정보 */}
            <div className="px-5 pt-4 pb-3">
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <p className="text-xl font-bold leading-snug mb-3" style={{ color: '#183328' }}>{ev.product_name}</p>
              {/* 경품 카드 */}
              <div className="flex items-center gap-3 rounded-2xl p-3 mb-3" style={{ background: '#183328' }}>
                {ev.prize_image_url ? (
                  <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 48, height: 48, background: '#fff' }}>
                    <Image src={ev.prize_image_url} alt={ev.prize_description} fill className="object-contain" sizes="48px" />
                  </div>
                ) : (
                  <div className="flex-shrink-0 rounded-xl flex items-center justify-center text-2xl"
                    style={{ width: 48, height: 48, background: 'rgba(255,255,255,0.1)' }}>&#127873;</div>
                )}
                <div>
                  <p className="text-xs font-bold mb-0.5" style={{ color: '#8aad9d' }}>구매인증 시 추첨 지급</p>
                  <p className="text-base font-bold text-white">{ev.prize_description}</p>
                  <p className="text-xs font-bold" style={{ color: '#f2b866' }}>총 {ev.winner_count}명 추첨</p>
                  {formatDateRange(ev.start_date, ev.end_date) && (
                    <p className="text-xs font-bold mt-1" style={{ color: '#8aad9d' }}>📅 응모기간 {formatDateRange(ev.start_date, ev.end_date)}</p>
                  )}
                </div>
              </div>
              {/* 참여 현황 */}
              <EventStatsSection eventId={ev.id} />
            </div>
          </div>

          {/* 폼 영역 */}
          <div className="flex-1 p-6 md:p-10 lg:p-14">
            {ev.status === 'completed' ? (
              /* 진행 완료: 폼 차단, 당첨 확인만 */
              <div>
                <div className="rounded-2xl px-6 py-5 mb-6 flex items-center gap-4"
                  style={{ background: '#f9f7f2', border: '1.5px solid #eadcc2' }}>
                  <span className="text-3xl">🎉</span>
                  <div>
                    <p className="text-base font-bold mb-0.5" style={{ color: '#183328' }}>이벤트가 종료되었습니다</p>
                    <p className="text-sm" style={{ color: '#4d5f55' }}>참여해 주신 분들 감사합니다. 아래에서 당첨 결과를 확인하세요.</p>
                  </div>
                </div>
                <EventWinnersSection eventId={ev.id} />
                <EventParticipantsSection eventId={ev.id} />
              </div>
            ) : (
              /* 진행 중: 정상 폼 */
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
                <p className="text-sm mb-2" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>
                {formatDateRange(ev.start_date, ev.end_date) && (
                  <div className="inline-flex items-center gap-2 rounded-xl px-4 py-2 mb-4"
                    style={{ background: '#f0f9f4', border: '1.5px solid #b2d8c4' }}>
                    <span className="text-base">📅</span>
                    <span className="text-sm font-extrabold" style={{ color: '#183328' }}>응모기간</span>
                    <span className="text-sm font-bold" style={{ color: '#1a6640' }}>{formatDateRange(ev.start_date, ev.end_date)}</span>
                  </div>
                )}

                {/* 응모 전 확인 */}
                <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid #eadcc2' }}>
                  <div className="px-4 py-2.5" style={{ background: '#183328' }}>
                    <p className="text-xs font-bold text-white">📋 응모 전 확인하세요</p>
                  </div>
                  <div className="px-4 py-4 flex flex-col gap-4" style={{ background: '#f9f7f2' }}>
                    <div className="flex gap-3">
                      <span className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full h-fit mt-0.5"
                        style={{ background: '#183328', color: '#f2b866' }}>①</span>
                      <div>
                        <p className="text-sm font-bold mb-0.5" style={{ color: '#183328' }}>주문 번호 확인방법</p>
                        <p className="text-xs leading-relaxed" style={{ color: '#4d5f55' }}>
                          네이버 앱 → <strong>Pay 버튼</strong> → <strong>결제내역</strong> → 주문 상품 누르기<br />
                          → <strong>주문번호 복사</strong> → 결제 주문번호 입력하기
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full h-fit mt-0.5"
                        style={{ background: '#183328', color: '#f2b866' }}>②</span>
                      <div>
                        <p className="text-sm font-bold mb-0.5" style={{ color: '#183328' }}>인증코드 확인 방법</p>
                        <p className="text-xs leading-relaxed" style={{ color: '#4d5f55' }}>
                          카카오톡 앱 → <strong>돋보기 누르기</strong> → <strong>마실곰</strong> 검색 후 채널 추가<br />
                          → 웰컴 메시지로 발송된 <strong>인증코드</strong>를 입력해 주세요.<br />
                          <span style={{ color: '#4d5f55', fontWeight: 600 }}>이미 친추하신 분: 채널 소식에서 이번 공구템 인증코드를 확인해 주세요.</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <EventEntryForm eventId={ev.id} productName={ev.product_name} />
                <EventParticipantsSection eventId={ev.id} />
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}