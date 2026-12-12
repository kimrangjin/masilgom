import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import { calcDiscount, formatPrice, calcDday } from '@/lib/utils'

export const revalidate = 0

async function getProduct(slug: string): Promise<Product | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single()
  return data as Product | null
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProduct(params.slug)
  if (!product) return { title: '마실곰' }
  const desc = product.key_benefit || product.summary || '마실곰 공동구매'
  return {
    title: `${product.name} | 마실곰`,
    description: desc,
    openGraph: {
      title: `${product.name} | 마실곰`,
      description: desc,
      images: product.image_url ? [{ url: product.image_url }] : [],
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)
  if (!product) notFound()

  const discount = calcDiscount(product.store_price, product.group_price)
  const dday = calcDday(product.end_date)
  const isClosed = product.status === 'closed' || product.status === 'dropped' || dday === '종료'
  const isInfluencer = product.type === 'influencer_available'
  const dmUrl = 'https://ig.me/m/masilgom_market'

  const BuyButton = ({ large = false }: { large?: boolean }) => (
    <div className="flex flex-col gap-2 w-full">
      {!isClosed && product.reels_url && (
        <a
          href={product.reels_url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 w-full font-bold rounded-btn text-white transition-opacity hover:opacity-90 ${large ? 'py-4 text-base' : 'py-3.5 text-sm'}`}
          style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          공구 릴스 보기
        </a>
      )}
      <a
        href={product.payment_url || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full font-bold rounded-btn text-white transition-opacity hover:opacity-90 ${large ? 'py-4 text-base' : 'py-3.5 text-sm'}`}
        style={{ background: isClosed ? '#8a9e96' : '#183328', pointerEvents: isClosed ? 'none' : 'auto' }}
      >
        {isClosed ? '공구 종료' : '지금 결제하기 →'}
      </a>
    </div>
  )

  const DmButton = ({ large = false }: { large?: boolean }) => (
    <a
      href={dmUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 w-full font-bold rounded-btn text-white transition-opacity hover:opacity-80 ${large ? 'py-4 text-base' : 'py-3.5 text-sm'}`}
      style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
    >
      DM으로 문의하기
    </a>
  )

  return (
    <>
      {/* 모바일 하단 고정 버튼 */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t p-3" style={{ borderColor: '#eadcc2' }}>
        {isInfluencer ? <DmButton large /> : <BuyButton large />}
      </div>

      <article className="pb-28 md:pb-0 bg-white min-h-screen">
        {/* 뒤로가기 */}
        <div className="container-main max-w-4xl mx-auto pt-6 pb-2">
          <Link href="/products" className="inline-flex items-center gap-1.5 text-sm transition-colors hover:opacity-70" style={{ color: '#4d5f55' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            목록으로
          </Link>
        </div>

        {/* ── 상단: 이미지 + 구매 정보 ── */}
        <div className="container-main max-w-4xl mx-auto px-4 pb-10">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* 이미지 */}
              <div className="relative aspect-square bg-cream">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-4"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ color: '#c8b89a' }}>
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                  </div>
                )}
                {isClosed && (
                  <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.45)' }}>
                    <span className="text-white font-bold text-xl">공구 종료</span>
                  </div>
                )}
              </div>

              {/* 상품 정보 */}
              <div className="flex flex-col p-7 gap-5">
                {/* 카테고리 + 제목 */}
                <div>
                  {product.category && (
                    <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-2"
                      style={{ background: '#fff8ec', color: '#183328', border: '1px solid #eadcc2' }}>
                      {product.category}
                    </span>
                  )}
                  <h1 className="text-3xl font-bold leading-snug mb-2" style={{ color: '#183328' }}>{product.name}</h1>
                  {product.key_benefit && (
                    <p className="text-base leading-relaxed" style={{ color: '#4d5f55' }}>{product.key_benefit}</p>
                  )}
                </div>

                {/* 공구 기간 */}
                {product.end_date && (
                  <div className="flex items-center gap-2 text-base flex-wrap">
                    <span style={{ color: '#8a9e96' }}>마감</span>
                    <span className="font-medium" style={{ color: '#183328' }}>
                      {new Date(product.end_date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                    {dday && dday !== '종료' && (
                      <span className="font-bold px-2.5 py-0.5 rounded-full text-xs"
                        style={{ background: dday === 'D-day' ? '#fee2e2' : '#f0fdf4', color: dday === 'D-day' ? '#ef4444' : '#16a34a' }}>
                        {dday}
                      </span>
                    )}
                  </div>
                )}

                {/* 가격 */}
                {(product.store_price || product.group_price || (product.options && product.options.length > 0)) && (
                  <div className="border-t border-b py-5" style={{ borderColor: '#f0ebe0' }}>
                    {product.store_price && !(product.options?.some(o => o.store_price)) && (
                      <p className="text-base line-through mb-1" style={{ color: '#b0b8b4' }}>
                        스토어가 {formatPrice(product.store_price)}
                      </p>
                    )}
                    {product.options && product.options.length > 0 ? (
                      <div className="flex flex-col gap-2 mt-1">
                        {product.options.map((opt, i) => {
                          const optDiscount = opt.store_price ? Math.round((1 - opt.price / opt.store_price) * 100) : null
                          return (
                          <div key={i} className="rounded-lg px-3 py-2.5" style={{ background: '#f9f7f0' }}>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium" style={{ color: '#4d5f55' }}>{opt.name || `옵션 ${i + 1}`}</span>
                              <div className="flex items-center gap-2">
                                {optDiscount !== null && optDiscount > 0 && (
                                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: '#fee3e3', color: '#c0392b' }}>{optDiscount}% 할인</span>
                                )}
                                <span className="text-lg font-bold" style={{ color: '#183328' }}>{formatPrice(opt.price)}</span>
                              </div>
                            </div>
                            {opt.store_price && (
                              <p className="text-sm line-through mt-0.5" style={{ color: '#b0b8b4' }}>정상가 {formatPrice(opt.store_price)}</p>
                            )}
                          </div>
                        )})}

                      </div>
                    ) : (
                      <div className="flex items-center gap-3 flex-wrap">
                        {product.group_price && (
                          <span className="text-3xl font-bold" style={{ color: '#183328' }}>
                            {formatPrice(product.group_price)}
                          </span>
                        )}
                        {discount !== null && (
                          <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: '#fee3e3', color: '#c0392b' }}>
                            {discount}% 할인
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 구매/DM 버튼 (데스크톱) */}
                <div className="hidden md:block mt-auto">
                  {isInfluencer ? <DmButton large /> : <BuyButton large />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 하단: 상세 내용 ── */}
        <div className="container-main max-w-4xl mx-auto px-4 flex flex-col gap-6 pb-16">

          {/* 추천 이유 */}
          {product.promo_text && (
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="text-lg font-bold mb-4" style={{ color: '#183328' }}>추천 이유</h2>
              <div className="text-base leading-loose whitespace-pre-wrap" style={{ color: '#4d5f55' }}>{product.promo_text}</div>
            </div>
          )}

          {/* 상세 사진 */}
          {product.promo_images && product.promo_images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.promo_images.map((url, i) => (
                <div key={i} className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-sm">
                  <Image src={url} alt={`${product.name} 상세 ${i + 1}`} fill className="object-contain p-3" sizes="(max-width: 640px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          )}

          {/* 공구 혜택 */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="text-lg font-bold mb-4" style={{ color: '#183328' }}>공구 혜택</h2>
              <ul className="flex flex-col gap-3">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-base" style={{ color: '#4d5f55' }}>
                    <span className="mt-0.5 flex-shrink-0 font-bold text-base" style={{ color: '#f2b866' }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 배송·교환·CS */}
          {(product.shipping_fee || product.shipping_schedule || product.exchange_policy || product.cs_contact) && (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <h2 className="text-base font-bold px-7 py-4 border-b" style={{ color: '#183328', borderColor: '#f0ebe0' }}>배송 · 교환 · 환불</h2>
              <div className="divide-y" style={{ borderColor: '#f0ebe0' }}>
                {[
                  { label: '배송비', value: product.free_shipping_threshold ? `${formatPrice(product.free_shipping_threshold)} 이상 무료배송 (미만 시 ${product.shipping_fee || '별도'})` : product.shipping_fee },
                  { label: '발송 일정', value: product.shipping_schedule },
                  { label: '교환·환불', value: product.exchange_policy },
                  { label: 'CS 연락처', value: product.cs_contact },
                ].filter(r => r.value).map(r => (
                  <div key={r.label} className="flex gap-6 px-7 py-4 text-base border-t" style={{ borderColor: '#f0ebe0' }}>
                    <span className="w-24 flex-shrink-0 font-medium" style={{ color: '#8a9e96' }}>{r.label}</span>
                    <span style={{ color: '#4d5f55' }}>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 상품정보고시 */}
          {product.product_info && (
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="text-base font-bold mb-3" style={{ color: '#183328' }}>상품정보고시</h2>
              <div className="text-sm leading-loose whitespace-pre-wrap" style={{ color: '#4d5f55' }}>{product.product_info}</div>
            </div>
          )}

          {/* 판매자 정보 */}
          {product.seller_info && (
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="text-base font-bold mb-3" style={{ color: '#183328' }}>판매자 정보</h2>
              <div className="text-sm leading-loose whitespace-pre-wrap" style={{ color: '#4d5f55' }}>{product.seller_info}</div>
            </div>
          )}

        </div>
      </article>
    </>
  )
}
