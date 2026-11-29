export type ProductStatus =
  | 'surveying'
  | 'negotiating'
  | 'upcoming'
  | 'live'
  | 'closed'
  | 'dropped'

export const STATUS_LABELS: Record<ProductStatus, string> = {
  surveying:   '공구 오픈 희망',
  negotiating: '소싱 협의 중',
  upcoming:    '공구 오픈 예정',
  live:        '공구 진행 중',
  closed:      '종료',
  dropped:     '소싱 어려움',
}

export const ALL_STATUSES: ProductStatus[] = [
  'surveying', 'negotiating', 'upcoming', 'live', 'closed', 'dropped',
]

export interface Product {
  id: string
  name: string
  summary: string | null
  description: string | null
  category: string | null
  image_url: string | null
  status: ProductStatus
  goal_votes: number
  vote_count: number
  status_note: string | null
  sale_url: string | null
  open_chat_url: string | null
  open_at: string | null
  sort_order: number
  created_at: string
}

export interface ProductRequest {
  id: string
  name: string
  link: string | null
  reason: string | null
  ip_hash: string | null
  status: string
  created_at: string
}

// Admin compatibility — kept for admin dashboard status selector
export type SourceStatus = ProductStatus
export const SOURCE_STATUSES: ProductStatus[] = ALL_STATUSES
