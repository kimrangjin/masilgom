'use client'

import { useState } from 'react'

interface Item { number: number; name: string; date: string }

const PAGE_SIZE = 10

export default function StaticPaginatedList({ items }: { items: Item[] }) {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(items.length / PAGE_SIZE)
  const slice = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <div className="flex flex-col gap-1.5">
        {slice.map(p => (
          <div key={p.number} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
            <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{p.number}</span>
            <span className="text-sm font-bold" style={{ color: '#183328' }}>{p.name}</span>
            <span className="text-xs" style={{ color: '#8a9e96' }}>구매 인증 참여 완료</span>
            <span className="ml-auto text-xs flex-shrink-0" style={{ color: '#b2bdb8' }}>{p.date}</span>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-30"
            style={{ background: '#f9f7f0', color: '#183328', border: '1px solid #eadcc2' }}
          >‹ 이전</button>
          <span className="text-xs" style={{ color: '#8a9e96' }}>{page} / {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-30"
            style={{ background: '#f9f7f0', color: '#183328', border: '1px solid #eadcc2' }}
          >다음 ›</button>
        </div>
      )}
    </div>
  )
}
