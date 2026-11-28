import Image from 'next/image'
import { Product } from '@/lib/types'
import StatusBadge from './StatusBadge'
import VoteButton from './VoteButton'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">
      {/* 상품 이미지 */}
      <div className="relative w-full aspect-[4/3] bg-gray-50 overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-200">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <StatusBadge status={product.status} />
        </div>
      </div>

      {/* 카드 내용 */}
      <div className="p-5 flex flex-col gap-4">
        <div>
          <h3 className="font-bold text-text-main text-lg leading-snug mb-1">{product.name}</h3>
          {product.description && (
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{product.description}</p>
          )}
        </div>

        <div className="pt-1 border-t border-gray-50">
          <VoteButton
            productId={product.id}
            status={product.status}
            initialVoteCount={product.vote_count ?? 0}
          />
        </div>
      </div>
    </div>
  )
}
