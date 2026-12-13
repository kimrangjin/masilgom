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

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col">
      <div className="relative aspect-square bg-cream">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-2"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ color: '#c8b89a' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
          </div>
        )}
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: '#fff8ec', color: '#183328', border: '1px solid #eadcc2' }}>
            {product.category}
          </span>
        )}
        <div className="absolute top-3 right-3">
          {isUpcoming ? (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#b45309', border: '1px solid #fcd34d', backdropFilter: 'blur(4px)' }}>
              곧 공구 예정
            </span>
          ) : (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#15803d', border: '1px solid #86efac', backdropFilter: 'blur(4px)' }}>
              ● 공구 진행 중
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <p className="font-bold text-base leading-snug line-clamp-2" style={{ color: '#183328', wordBreak: 'keep-all' }}>
          {product.name}
        </p>

        {product.key_benefit && (
          <p className="text-sm leading-relaxed rounded-lg px-3 py-2.5 font-medium line-clamp-2" style={{ background: '#111111', color: '#ffffff', wordBreak: 'keep-all' }}>
            {product.key_benefit}
          </p>
        )}

        {dateRange && (
          <p className="text-xs font-medium" style={{ color: '#4d5f55' }}>📅 공구기간 {dateRange}</p>
        )}

        <div className="flex flex-col gap-1">
          {product.store_price && (
            <p className="text-sm line-through" style={{ color: '#8a9e96' }}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          <div className="flex items-center gap-2 flex-wrap">
            {product.group_price && (
              <p className="text-lg font-bold" style={{ color: '#183328' }}>
                공구가 {formatPrice(product.group_price)}
              </p>
            )}
            {discount !== null && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: '#fee3e3', color: '#c0392b' }}>
                {discount}% 할인
              </span>
            )}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          {product.reels_url && (
            <a
              href={product.reels_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-90"
              style={{ background: '#fff0f3', color: '#be185d', border: '1.5px solid #fbcfe8' }}
            >
              ❤️ 공구 릴스 보기
            </a>
          )}
          {product.payment_url && (
            isUpcoming ? (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn text-white w-full transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)', letterSpacing: '0.02em', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}
              >
                구매 예정
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </button>
            ) : (
              <a
                href={product.payment_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn text-white transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg, #183328 0%, #24593c 100%)', letterSpacing: '0.02em', boxShadow: '0 2px 8px rgba(24,51,40,0.25)' }}
              >
                지금 구매하기
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </a>
            )
          )}
        </div>
      </div>

      {/* 공구 예정 안내 모달 */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-5">
              <div className="text-4xl mb-3">🗓️</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#183328' }}>아직 공구 오픈 전이에요!</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
                {dateRange
                  ? <>공구 기간 <strong style={{ color: '#183328' }}>{dateRange}</strong> 에<br />구매하실 수 있습니다.</>
                  : '공구 오픈 일정을 기다려 주세요!'}
              </p>
            </div>
            {product.reels_url && (
              <a
                href={product.reels_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full text-sm font-bold py-2.5 rounded-btn mb-2 transition-opacity hover:opacity-90"
                style={{ background: '#fff0f3', color: '#be185d', border: '1.5px solid #fbcfe8' }}
              >
                ❤️ 공구 릴스 미리보기
              </a>
            )}
            <button
              onClick={() => setShowModal(false)}
              className="w-full text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-80"
              style={{ background: '#f3ede2', color: '#4d5f55' }}
            >
              닫기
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
