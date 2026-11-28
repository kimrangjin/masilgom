'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Product, SOURCE_STATUSES, SourceStatus } from '@/lib/types'
import ProductForm from './ProductForm'

export default function AdminDashboardPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchProducts = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/admin/products')
      if (res.status === 401) {
        router.push('/admin')
        return
      }
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } finally {
      setIsLoading(false)
    }
  }, [router])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleStatusChange = async (id: string, status: SourceStatus) => {
    await fetch(`/api/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    )
  }

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`"${name}" 상품을 삭제하시겠습니까?\n해당 상품의 투표 데이터도 함께 삭제됩니다.`)) return
    await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-main">관리자 대시보드</h1>
          <p className="text-gray-500 text-sm mt-1">상품을 추가하고 소싱 상태를 관리하세요.</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 px-4 py-2 rounded-lg transition-colors"
        >
          로그아웃
        </button>
      </div>

      {/* 상품 추가 폼 */}
      <div className="mb-8">
        <ProductForm onSuccess={fetchProducts} />
      </div>

      {/* 상품 목록 */}
      <div className="bg-card border border-gray-100 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-text-main">상품 목록 ({products.length}개)</h2>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-gray-400">불러오는 중...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-400">등록된 상품이 없습니다.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">순서</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">이미지</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">상품명</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">소싱 상태</th>
                  <th className="text-right px-4 py-3 text-gray-500 font-medium">투표 수</th>
                  <th className="text-center px-4 py-3 text-gray-500 font-medium">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-gray-500">{product.display_order}</td>
                    <td className="px-4 py-3">
                      {product.image_url ? (
                        <div className="relative w-12 h-9 rounded overflow-hidden border border-gray-100">
                          <Image
                            src={product.image_url}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-9 rounded bg-gray-100 flex items-center justify-center text-gray-300 text-xs">
                          없음
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-text-main">{product.name}</p>
                      {product.description && (
                        <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">{product.description}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={product.status}
                        onChange={(e) => handleStatusChange(product.id, e.target.value as SourceStatus)}
                        className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-green"
                      >
                        {SOURCE_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {(product.vote_count ?? 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="text-xs text-red-400 hover:text-red-600 border border-red-100 hover:border-red-300 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
