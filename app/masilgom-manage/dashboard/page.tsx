'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Product, STATUS_LABELS, ALL_STATUSES, ProductStatus } from '@/lib/types'
import { calcDiscount, formatPrice } from '@/lib/utils'
import ProductForm from './ProductForm'

export default function AdminDashboardPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'active_groupbuy' | 'influencer_available' | 'both'>('all')

  const fetchProducts = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/admin/products')
      if (res.status === 401) { router.push('/masilgom-manage'); return }
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } finally {
      setIsLoading(false)
    }
  }, [router])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleStatusChange = async (id: string, status: ProductStatus) => {
    await fetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)))
  }

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`"${name}" 상품을 삭제하시겠습니까?`)) return
    await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/masilgom-manage')
  }

  const visible = filterType === 'all' ? products : products.filter((p) => p.type === filterType)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{color:'#183328'}}>관리자 대시보드</h1>
          <p className="text-sm mt-1" style={{color:'#4d5f55'}}>상품을 추가하고 상태를 관리하세요.</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            <Link href="/masilgom-manage/proposals" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
              📋 브랜드 제안서 보기
            </Link>
            <Link href="/masilgom-manage/sourcing" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{background:'#e6f4ed', color:'#183328', border:'1px solid #b2d8c4'}}>
              🧮 소싱 마진 계산기
            </Link>
            <Link href="/masilgom-manage/analytics" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{background:'#edf2ff', color:'#183328', border:'1px solid #b2c5f5'}}>
              📊 방문 통계
            </Link>
            <Link href="/masilgom-manage/event" className="inline-block text-xs font-bold px-3 py-1 rounded-full" style={{background:'#fff8ec', color:'#e8a33d', border:'1px solid #f2b866'}}>
              🎁 구매인증 이벤트
            </Link>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm border px-4 py-2 rounded-lg transition-colors hover:border-red-200 hover:text-red-500"
          style={{borderColor:'#eadcc2', color:'#4d5f55'}}
        >
          로그아웃
        </button>
      </div>

      {/* 상품 추가/수정 폼 */}
      <div className="mb-8">
        <ProductForm
          onSuccess={fetchProducts}
          editProduct={editingProduct}
          onCancelEdit={() => setEditingProduct(null)}
        />
      </div>

      {/* 상품 목록 */}
      <div className="bg-white border rounded-2xl overflow-hidden" style={{borderColor:'#eadcc2'}}>
        <div className="px-6 py-4 border-b flex items-center justify-between gap-4" style={{borderColor:'#eadcc2'}}>
          <h2 className="font-bold" style={{color:'#183328'}}>상품 목록 ({visible.length}개)</h2>
          <div className="flex gap-2">
            {(['all','influencer_available','active_groupbuy','both'] as const).map((t) => (
              <button key={t} onClick={() => setFilterType(t)}
                className="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
                style={filterType === t
                  ? {background:'#183328', color:'white'}
                  : {background:'#f9f7f0', color:'#4d5f55'}}>
                {t === 'all' ? '전체' : t === 'active_groupbuy' ? '공구중인 상품' : t === 'influencer_available' ? '파트너 모집' : '양쪽 모두'}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12" style={{color:'#8a9e96'}}>불러오는 중...</div>
        ) : visible.length === 0 ? (
          <div className="text-center py-12" style={{color:'#8a9e96'}}>등록된 상품이 없습니다.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{background:'#f9f7f0'}}>
                <tr>
                  <th className="text-left px-4 py-3 font-medium" style={{color:'#4d5f55'}}>구분</th>
                  <th className="text-left px-4 py-3 font-medium" style={{color:'#4d5f55'}}>이미지</th>
                  <th className="text-left px-4 py-3 font-medium" style={{color:'#4d5f55'}}>상품명</th>
                  <th className="text-left px-4 py-3 font-medium" style={{color:'#4d5f55'}}>가격</th>
                  <th className="text-left px-4 py-3 font-medium" style={{color:'#4d5f55'}}>상태</th>
                  <th className="text-center px-4 py-3 font-medium" style={{color:'#4d5f55'}}>관리</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((product) => {
                  const discount = calcDiscount(product.store_price, product.group_price)
                  return (
                    <tr key={product.id} className="border-t hover:bg-gray-50/50" style={{borderColor:'#f0ebe0'}}>
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap"
                          style={product.type === 'active_groupbuy'
                            ? {background:'#183328', color:'white'}
                            : product.type === 'both'
                            ? {background:'#0369a1', color:'white'}
                            : {background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
                          {product.type === 'active_groupbuy' ? '공구중' : product.type === 'both' ? '양쪽 모두' : '파트너'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {product.image_url ? (
                          <div className="relative w-12 h-9 rounded overflow-hidden border" style={{borderColor:'#eadcc2'}}>
                            <Image src={product.image_url} alt={product.name} fill className="object-cover" sizes="48px" />
                          </div>
                        ) : (
                          <div className="w-12 h-9 rounded flex items-center justify-center text-xs" style={{background:'#f0ebe0', color:'#8a9e96'}}>없음</div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium" style={{color:'#183328'}}>{product.name}</p>
                        {product.key_benefit && (
                          <p className="text-xs mt-0.5 line-clamp-1" style={{color:'#8a9e96'}}>{product.key_benefit}</p>
                        )}
                        {product.slug && (
                          <a href={`/products/${product.slug}`} target="_blank" rel="noopener noreferrer"
                            className="text-xs underline" style={{color:'#8a9e96'}}>/products/{product.slug}</a>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap" style={{color:'#183328'}}>
                        {product.group_price ? (
                          <div>
                            <p className="font-medium">{formatPrice(product.group_price)}</p>
                            {discount !== null && (
                              <p className="text-xs" style={{color:'#f2b866'}}>{discount}% 할인</p>
                            )}
                          </div>
                        ) : <span style={{color:'#8a9e96'}}>-</span>}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={product.status}
                          onChange={(e) => handleStatusChange(product.id, e.target.value as ProductStatus)}
                          className="border rounded-lg px-2 py-1.5 text-xs"
                          style={{borderColor:'#eadcc2', color:'#183328'}}
                        >
                          {ALL_STATUSES.map((s) => (
                            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => { setEditingProduct(product); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                            className="text-xs border px-3 py-1.5 rounded-lg transition-colors hover:opacity-80"
                            style={{borderColor:'#24493a', color:'#24493a'}}
                          >
                            수정
                          </button>
                          <button
                            onClick={() => handleDelete(product.id, product.name)}
                            className="text-xs border px-3 py-1.5 rounded-lg transition-colors hover:border-red-300 hover:text-red-600"
                            style={{borderColor:'#fca5a5', color:'#ef4444'}}
                          >
                            삭제
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
