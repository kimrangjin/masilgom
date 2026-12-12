import type { SupabaseClient } from '@supabase/supabase-js'

const COOLDOWN_MONTHS = 3
// 참여자가 당첨 인원의 이 배수를 초과할 때만 쿨다운 적용
const COOLDOWN_MULTIPLIER = 3

/**
 * 3개월 쿨다운 필터
 * - pool.length > winnerCount * 3 일 때만 적용 (참여자가 충분히 많을 때)
 * - 최근 3개월 내 당첨 이력이 있는 계정을 제외
 * - 필터 후 풀이 비면 원본 반환 (전원 쿨다운인 극단적 경우)
 */
export async function filterByCooldown<T extends { id: string; name?: string | null }>(
  supabase: SupabaseClient,
  pool: T[],
  winnerCount: number
): Promise<{ pool: T[]; cooldownApplied: boolean; excludedCount: number }> {
  if (pool.length <= winnerCount * COOLDOWN_MULTIPLIER) {
    return { pool, cooldownApplied: false, excludedCount: 0 }
  }

  const since = new Date()
  since.setMonth(since.getMonth() - COOLDOWN_MONTHS)

  const { data: recentWinners } = await supabase
    .from('event_entries')
    .select('name')
    .eq('is_winner', true)
    .gte('created_at', since.toISOString())

  if (!recentWinners?.length) {
    return { pool, cooldownApplied: true, excludedCount: 0 }
  }

  const cooldownSet = new Set(
    recentWinners.map(w => (w.name ?? '').trim().toLowerCase())
  )

  const filtered = pool.filter(e => !cooldownSet.has((e.name ?? '').trim().toLowerCase()))
  const excludedCount = pool.length - filtered.length

  // 극단적 경우: 모두 쿨다운 → 원본 사용
  if (filtered.length === 0) {
    return { pool, cooldownApplied: true, excludedCount }
  }

  return { pool: filtered, cooldownApplied: true, excludedCount }
}
