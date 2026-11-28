import { SourceStatus } from '@/lib/types'

const statusConfig: Record<SourceStatus, { label: string; className: string }> = {
  '수요 조사 중': {
    label: '수요 조사 중',
    className: 'bg-gray-100 text-gray-600',
  },
  '소싱 검토 중': {
    label: '소싱 검토 중',
    className: 'bg-blue-50 text-blue-600',
  },
  '제조사 협의 중': {
    label: '제조사 협의 중',
    className: 'bg-yellow-50 text-yellow-700',
  },
  '공동구매 예정': {
    label: '공동구매 예정',
    className: 'bg-green/10 text-green',
  },
  종료: {
    label: '종료',
    className: 'bg-red-50 text-red-500',
  },
}

export default function StatusBadge({ status }: { status: SourceStatus }) {
  const config = statusConfig[status]
  return (
    <span className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full tracking-wide ${config.className}`}>
      {config.label}
    </span>
  )
}
