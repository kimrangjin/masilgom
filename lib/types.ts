export type SourceStatus =
  | '수요 조사 중'
  | '소싱 검토 중'
  | '제조사 협의 중'
  | '공동구매 예정'
  | '종료'

export const SOURCE_STATUSES: SourceStatus[] = [
  '수요 조사 중',
  '소싱 검토 중',
  '제조사 협의 중',
  '공동구매 예정',
  '종료',
]

export interface Product {
  id: string
  name: string
  description: string | null
  image_url: string | null
  status: SourceStatus
  display_order: number
  created_at: string
  notified_at: string | null
  vote_count?: number
}
