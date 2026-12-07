'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/types'
import GroupBuyCard from '@/components/GroupBuyCard'
import InfluencerProductCard from '@/components/InfluencerProductCard'

const DM_URL = 'https://ig.me/m/masilgom_market'

interface Props {
  activeGroupBuys: Product[]
  influencerProducts: Product[]
  kakaoUrl: string
}

export default function HomeProductTabs({ activeGroupBuys, influencerProducts, kakaoUrl }: Props) {
  const [tab, setTab] = useState<'live' | 'products'>('products')

  const isLive = tab === 'live'

  return (
    <section className="py-8 bg-white">
      <div className="container-main">
        {/* 탭 헤더 */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex gap-1 p-1 rounded-xl" style={{background:'#f3ede2'}}>
            <button
              onClick={() => setTab('products')}
              className="px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
              style={!isLive
                ? {background:'#183328', color:'white'}
                : {background:'transparent', color:'#8a9e96'}}
            >
              공구 파트너 모집
            </button>
            <button
              onClick={() => setTab('live')}
              className="px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
              style={isLive
                ? {background:'#183328', color:'white'}
                : {background:'transparent', color:'#8a9e96'}}
            >
              공구중인 상품
            </button>
          </div>
          <Link
            href={isLive ? '/live' : '/products'}
            className="text-sm font-bold flex items-center gap-1 transition-opacity hover:opacity-70 ml-auto"
            style={{color:'#183328'}}
          >
            전체 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>

        {/* 공구중인 상품 탭 */}
        {isLive && (
          activeGroupBuys.length === 0 ? (
            <div className="text-center py-14 rounded-2xl" style={{background:'#f9f7f0', color:'#8a9e96'}}>
              <p className="text-base mb-1">현재 진행 중인 공구가 없습니다.</p>
              <p className="text-sm mb-4">카카오 채널을 추가하면 새 공구 오픈 소식을 가장 먼저 받아볼 수 있어요.</p>
              <a
                href={kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-sm px-6 h-10 rounded-btn"
                style={{background:'#fee500', color:'#191600'}}
              >
                카카오 채널 추가하기
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeGroupBuys.map(p => <GroupBuyCard key={p.id} product={p} />)}
            </div>
          )
        )}

        {/* 공구 파트너 모집 탭 */}
        {!isLive && (
          influencerProducts.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-cream" style={{color:'#8a9e96'}}>
              <p className="text-base mb-1">등록된 상품이 없습니다.</p>
              <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {influencerProducts.map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
            </div>
          )
        )}
      </div>
    </section>
  )
}
