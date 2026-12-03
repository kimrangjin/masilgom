export function calcDiscount(storePx: number | null, groupPx: number | null): number | null {
  if (!storePx || !groupPx || storePx <= 0 || storePx <= groupPx) return null
  return Math.round((storePx - groupPx) / storePx * 100)
}

export function formatPrice(price: number): string {
  return price.toLocaleString('ko-KR') + '원'
}

export function calcDday(endDate: string | null): string | null {
  if (!endDate) return null
  const diff = Math.ceil((new Date(endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  if (diff < 0) return '종료'
  if (diff === 0) return 'D-day'
  return `D-${diff}`
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function generateSlug(_name: string): string {
  return 'product-' + Date.now().toString(36)
}
