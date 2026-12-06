import Link from 'next/link'

interface Props {
  currentPage: number
  totalPages: number
  basePath: string
}

export default function Pagination({ currentPage, totalPages, basePath }: Props) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {currentPage > 1 && (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="flex items-center justify-center w-9 h-9 rounded-lg border text-sm font-medium transition-colors hover:opacity-70"
          style={{ borderColor: '#eadcc2', color: '#4d5f55' }}
        >
          ‹
        </Link>
      )}
      {pages.map((p) => (
        <Link
          key={p}
          href={`${basePath}?page=${p}`}
          className="flex items-center justify-center w-9 h-9 rounded-lg text-sm font-bold transition-colors"
          style={
            p === currentPage
              ? { background: '#183328', color: 'white' }
              : { border: '1px solid #eadcc2', color: '#4d5f55' }
          }
        >
          {p}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="flex items-center justify-center w-9 h-9 rounded-lg border text-sm font-medium transition-colors hover:opacity-70"
          style={{ borderColor: '#eadcc2', color: '#4d5f55' }}
        >
          ›
        </Link>
      )}
    </div>
  )
}
