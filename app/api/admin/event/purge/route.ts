import { NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  const supabase = createAdminClient()

  // 개인정보 항목만 NULL로 파기. masked_name·prize_description·참여건수는 유지.
  const { error, count } = await supabase
    .from('event_entries')
    .update({ name: null, phone: null, order_number: null, pii_deleted: true })
    .eq('pii_deleted', false)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true, deleted_count: count ?? 0 })
}
