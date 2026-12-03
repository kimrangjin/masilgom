import { Product } from '@/lib/types'
import GroupBuyCard from './GroupBuyCard'

interface Props {
  products: Product[]
}

export default function ActiveGroupBuys({ products }: Props) {
  return (
    <section id="live" className="py-16 bg-white">
      <div className="container-main">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#e8a33d'}}>LIVE GROUP BUY</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl mb-1" style={{color:'#183328'}}>진행중인 공구</h2>
              <p className="text-sm" style={{color:'#4d5f55'}}>마실곰이 직접 운영하는 공동구매입니다.</p>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 rounded-2xl" style={{background:'#f9f7f0', color:'#8a9e96'}}>
            <p className="text-base mb-1">현재 진행 중인 공구가 없습니다.</p>
            <p className="text-sm">카카오 채널을 추가하면 새 공구 소식을 가장 먼저 받아볼 수 있어요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => (
              <GroupBuyCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
