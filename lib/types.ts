export type SampleSupport = 'free' | 'paid' | 'rental'

export const SAMPLE_SUPPORT_LABELS: Record<SampleSupport, string> = {
  free: '샘플 무상',
  paid: '샘플 유상',
  rental: '샘플 대여',
}

export type BrandShipping = 'free' | 'paid'

export const BRAND_SHIPPING_LABELS: Record<BrandShipping, string> = {
  free: '배송 무료',
  paid: '배송 유료',
}

export type ProductStatus =
  | 'surveying'
  | 'negotiating'
  | 'upcoming'
  | 'live'
  | 'closed'
  | 'dropped'

export type ProductType = 'active_groupbuy' | 'influencer_available' | 'both'

export const TYPE_LABELS: Record<ProductType, string> = {
  influencer_available: '파트너 모집',
  active_groupbuy: '공구중인 상품',
  both: '양쪽 모두',
}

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

export interface ProductOption {
  name: string
  store_price?: number
  price: number
}

export interface Product {
  id: string
  name: string
  type: ProductType
  slug: string | null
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
  store_price: number | null
  group_price: number | null
  payment_url: string | null
  reels_url: string | null
  start_date: string | null
  end_date: string | null
  key_benefit: string | null
  promo_text: string | null
  promo_images: string[] | null
  benefits: string[] | null
  shipping_fee: string | null
  shipping_schedule: string | null
  exchange_policy: string | null
  cs_contact: string | null
  product_info: string | null
  seller_info: string | null
  options: ProductOption[] | null
  sales_record: string | null
  sample_support: SampleSupport | null
  brand_handles_shipping: BrandShipping | null
  brand_handles_cs: boolean
  free_shipping_threshold: number | null
  brand: string | null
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

export type SourceStatus = ProductStatus
export const SOURCE_STATUSES: ProductStatus[] = ALL_STATUSES
