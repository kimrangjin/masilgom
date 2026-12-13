'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'
import { calcDiscount, formatPrice } from '@/lib/utils'

const DM_URL = 'https://ig.me/m/masilgom_market'

interface Props {
  activeGroupBuys: Product[]
  influencerProducts: Product[]
  kakaoUrl: string
}

function formatDateRange(start: string | null, end: string | null) {
  const fmt = (d: string) => {
    const dt = new Date(d)
    return `${dt.getMonth() + 1}/${dt.getDate()}`
  }
  if (start && end) return `${fmt(start)} ~ ${fmt(end)}`
  if (end) return `~ ${fmt(end)}`
  if (start) return `${fmt(start)} ~`
  return null
}

function GroupBuyCard({ product }: { product: Product }) {
  const discount = calcDiscount(product.store_price, product.group_price)
  const dateRange = formatDateRange(product.start_date, product.end_date)
  const isUpcoming = product.status === 'upcoming'
  const [showModal, setShowModal] = useState(false)

  const keyTags = product.key_benefit
    ? product.key_benefit.split(/[,/·\s]+/).map(s => s.trim()).filter(Boolean).slice(0, 4)
    : []

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col">
      {/* 이미지 */}
      <div className="relative aspect-square bg-cream">
        {product.image_url ? (
          <Image src={product.image_url} alt={product.name} fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ color: '#c8b89a' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
          </div>
        )}
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#183328', backdropFilter: 'blur(4px)' }}>
            {product.category}
          </span>
        )}
        <div className="absolute top-3 right-3">
          {isUpcoming ? (
            <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white flex items-center gap-1"
              style={{ background: '#f97316' }}>
              ⏰ 곧 공구 예정
            </span>
          ) : (
            <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white flex items-center gap-1"
              style={{ background: '#16a34a' }}>
              ● 공구 진행 중
            </span>
          )}
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {dateRange && (
          <p className="text-xs font-medium flex items-center gap-1" style={{ color: '#6b7280' }}>
            📅 공구 기간 {dateRange}
          </p>
        )}

        <p className="font-bold text-base leading-snug line-clamp-2" style={{ color: '#111827', wordBreak: 'keep-all' }}>
          {product.name}
        </p>

        {keyTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {keyTags.map((tag, i) => (
              <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ background: '#f3f4f6', color: '#374151' }}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 가격 */}
        <div className="flex flex-col gap-1 mt-1">
          {discount !== null && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full self-start"
              style={{ background: '#fee2e2', color: '#dc2626' }}>
              {discount}% 할인
            </span>
          )}
          {product.store_price && (
            <p className="text-sm line-through" style={{ color: '#9ca3af' }}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          {product.group_price && (
            <p className="text-xl font-bold" style={{ color: '#111827' }}>
              공구가 {formatPrice(product.group_price)}
            </p>
          )}
        </div>

        {/* 버튼 */}
        <div className="mt-auto flex flex-col gap-2 pt-1">
          {/* 릴스 버튼 */}
          {product.reels_url && (
            isUpcoming ? (
              <button onClick={() => setShowModal(true)} className="w-full flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn border transition-opacity hover:opacity-80"
                style={{ border: '1.5px solid #d1d5db', color: '#9ca3af', background: 'white' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>
                인스타 릴스 보기
              </button>
            ) : (
              <a href={product.reels_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn text-white transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="white"/></svg>
                인스타 릴스 보기
              </a>
            )
          )}

          {/* 구매 버튼 */}
          {product.payment_url && (
            isUpcoming ? (
              <button onClick={() => setShowModal(true)} className="w-full flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-btn text-white transition-opacity hover:opacity-80"
                style={{ background: '#374151' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                구매하기
              </button>
            ) : (
              <a href={product.payment_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-btn text-white transition-all hover:brightness-110"
                style={{ background: '#111827', boxShadow: '0 2px 10px rgba(0,0,0,0.22)', letterSpacing: '0.02em' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                구매하기
              </a>
            )
          )}
        </div>
      </div>

      {/* 공구 예정 안내 모달 */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-5">
              <div className="text-4xl mb-3">🗓️</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#183328' }}>아직 공구 오픈 전이에요!</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
                {dateRange
                  ? <>공구 기간 <strong style={{ color: '#183328' }}>{dateRange}</strong> 에<br />릴스 보기 및 구매가 가능합니다.</>
                  : '공구 오픈 일정을 기다려 주세요!'}
              </p>
            </div>
            <button onClick={() => setShowModal(false)}
              className="w-full text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-80"
              style={{ background: '#f3ede2', color: '#4d5f55' }}>
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function HomeProductTabs({ activeGroupBuys, influencerProducts }: Props) {
  const hasGroupBuys = activeGroupBuys.length > 0
  const [tab, setTab] = useState<'partner' | 'groupbuy'>('partner')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('tab') === 'groupbuy') {
      setTab('groupbuy')
      window.scrollTo({ top: document.getElementById('product-tabs')?.offsetTop ?? 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <section id="product-tabs" className="py-8 bg-white">
      <div className="container-main">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#f3ede2' }}>
              <button
                onClick={() => setTab('partner')}
                className="px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
                style={tab === 'partner'
                  ? { background: '#f2b866', color: '#183328' }
                  : { color: '#8a9e96' }}
              >
                공구 파트너 모집
              </button>
              {hasGroupBuys && (
                <button
                  onClick={() => setTab('groupbuy')}
                  className="px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
                  style={tab === 'groupbuy'
                    ? { background: '#bae6fd', color: '#0c4a6e' }
                    : { color: '#8a9e96' }}
                >
                  공구중인 상품
                </button>
              )}
            </div>
            {!hasGroupBuys && (
              <Link
                href="/?tab=groupbuy"
                className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
                style={{ background: '#bae6fd', color: '#0c4a6e' }}
              >
                공구중인 상품
              </Link>
            )}
            <Link
              href="/event"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: '#F6D5C8', color: '#8B3A2A' }}
            >
              공구 참여 혜택 ❤️
            </Link>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold flex items-center gap-1 transition-opacity hover:opacity-70 ml-auto"
            style={{ color: '#183328' }}
          >
            전체 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>

        {tab === 'partner' ? (
          influencerProducts.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-cream" style={{ color: '#8a9e96' }}>
              <p className="text-base mb-1">등록된 상품이 없습니다.</p>
              <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {influencerProducts.map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
            </div>
          )
        ) : (
          activeGroupBuys.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-cream" style={{ color: '#8a9e96' }}>
              <p className="text-base mb-1">진행 중인 공구가 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeGroupBuys.map(p => <GroupBuyCard key={p.id} product={p} />)}
            </div>
          )
        )}
      </div>
    </section>
  )
}
