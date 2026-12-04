import { Product } from '@/lib/types'
import InfluencerProductCard from './InfluencerProductCard'

interface Props {
  products: Product[]
  dmUrl: string
}

export default function InfluencerProducts({ products, dmUrl }: Props) {
  return (
    <section id="products" className="py-16" style={{background:'#fff8ec'}}>
      <div className="container-main">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-xs font-bold tracking-widest uppercase" style={{color:'#e8a33d'}}>FOR INFLUENCERS</p>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full" style={{background:'#183328', color:'white'}}>인플루언서 전용</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl mb-1" style={{color:'#183328'}}>공구 파트너 모집</h2>
              <p className="text-sm" style={{color:'#4d5f55'}}>취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청하세요.</p>
            </div>
            <a
              href={dmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-2 text-sm font-bold px-5 h-10 rounded-btn transition-opacity hover:opacity-80"
              style={{background:'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color:'white'}}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none"/>
              </svg>
              DM으로 문의하기
            </a>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white" style={{color:'#8a9e96'}}>
            <p className="text-base">등록된 상품이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => (
              <InfluencerProductCard key={product.id} product={product} dmUrl={dmUrl} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
