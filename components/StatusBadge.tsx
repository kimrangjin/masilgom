import { ProductStatus, STATUS_LABELS } from '@/lib/types'

const BADGE_STYLES: Record<ProductStatus, { bg: string; color: string }> = {
  surveying:   { bg: '#fff8ec', color: '#4d5f55' },
  negotiating: { bg: '#fee9a8', color: '#7a5c00' },
  upcoming:    { bg: '#183328', color: '#fee500' },
  live:        { bg: '#f2b866', color: '#5a3500' },
  closed:      { bg: '#d1d5db', color: '#6b7280' },
  dropped:     { bg: '#d1d5db', color: '#6b7280' },
}

export default function StatusBadge({ status }: { status: ProductStatus }) {
  const style = BADGE_STYLES[status] || BADGE_STYLES.surveying
  return (
    <span
      className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full leading-none"
      style={{ background: style.bg, color: style.color, border: `1px solid ${style.bg === '#fff8ec' ? '#eadcc2' : style.bg}` }}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
