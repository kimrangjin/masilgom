'use client'

import Image from 'next/image'
import { Product } from '@/lib/types'
import StatusBadge from './StatusBadge'
import VoteButton from './VoteButton'

// 카테고리 없을 때 색상 타일용 팔레트
const TILE_COLORS = [
  '#24493a', '#3d5c3a', '#5c4a1a', '#7a5c2a', '#3a4a2a', '#4a3a1a',
]

function getTileColor(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0
  return TILE_COLORS[Math.abs(hash) % TILE_COLORS.length]
}

export default function ProductCard({ product, kakaoUrl }: { product: Product; kakaoUrl: string }) {
  const tileColor = getTileColor(product.id)

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border" style={{borderColor:'#eadcc2'}}>
      {/* 이미지 or 색상 타일 */}
      <div className="relative w-full bg-white" style={{paddingTop:'62%'}}>
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-contain"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{background: tileColor}}
          >
            <span
              className="font-serif font-black text-white select-none"
              style={{fontSize: product.category && product.category.length <= 1 ? '52px' : '36px'}}
            >
              {product.category || product.name.slice(0, 1)}
            </span>
          </div>
        )}
        {/* 상태 배지 (좌상단) */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={product.status} />
        </div>
      </div>

      {/* 카드 내용 */}
      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-bold text-base leading-snug" style={{color:'#183328', fontFamily:'inherit'}}>
            {product.name}
          </h3>
          {(product.summary || product.description) && (
            <p className="text-xs mt-1 leading-relaxed line-clamp-2" style={{color:'#4d5f55'}}>
              {product.summary || product.description}
            </p>
          )}
          {product.status === 'dropped' && product.status_note && (
            <p className="text-xs mt-1" style={{color:'#9ca3af'}}>{product.status_note}</p>
          )}
        </div>

        {product.sale_url && (
          <a
            href={product.sale_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full h-9 rounded-btn text-xs font-bold border transition-colors hover:opacity-80"
            style={{borderColor:'#eadcc2', color:'#183328', background:'#fff8ec'}}
          >
            🔗 상품 링크 보기
          </a>
        )}
        <VoteButton
          productId={product.id}
          productName={product.name}
          status={product.status}
          initialVoteCount={product.vote_count}
          goalVotes={product.goal_votes}
          kakaoUrl={kakaoUrl}
          openChatUrl={product.open_chat_url}
        />
      </div>
    </div>
  )
}
