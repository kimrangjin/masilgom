export const CATEGORY_GROUP_MAP: Record<string, string> = {
  '가습기': '리빙',
  '휴지통': '리빙',
  '탄소매트': '리빙',
  '에어프라이어': '주방용품',
  '쿠커': '주방용품',
  '찜기': '주방용품',
  '그라인더': '주방용품',
  '올리브오일': '주방용품',
}

// 그룹 표시 순서
export const GROUP_ORDER = ['리빙', '주방용품']

export function getCategoryGroup(category: string | null | undefined): string {
  if (!category) return '기타'
  return CATEGORY_GROUP_MAP[category] ?? category
}

export function sortedGroups(grouped: Record<string, unknown[]>): string[] {
  const ordered = GROUP_ORDER.filter(g => grouped[g])
  const rest = Object.keys(grouped).filter(g => !GROUP_ORDER.includes(g)).sort()
  return [...ordered, ...rest]
}
