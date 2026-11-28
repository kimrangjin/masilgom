import Image from 'next/image'
import { Product } from '@/lib/types'
import StatusBadge from './StatusBadge'
import VoteButton from './VoteButton'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      {/* 상품 이미지 */}
      <div className="relative w-full aspect-[4/3] bg-gray-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* 카드 내용 */}
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-text-main text-base leading-tight">{product.name}</h3>
          <StatusBadge status={product.status} />
        </div>

        {product.description && (
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{product.description}</p>
        )}

        <VoteButton
          productId={product.id}
          status={product.status}
          initialVoteCount={product.vote_count ?? 0}
        />
      </div>
    </div>
  )
}
