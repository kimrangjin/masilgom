import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  const { id, prize_description } = await req.json()
  if (!id) {
    return NextResponse.json({ error: 'id가 필요합니다.' }, { status: 400 })
  }
  if (!prize_description?.trim()) {
    return NextResponse.json({ error: '경품 내역을 입력해 주세요.' }, { status: 400 })
  }

  const supabase = createAdminClient()

  const { data: entry } = await supabase
    .from('event_entries')
    .select('name')
    .eq('id', id)
    .single()

  if (!entry?.name) {
    return NextResponse.json({ error: '이름 정보가 없습니다. PII가 이미 파기되었을 수 있습니다.' }, { status: 400 })
  }

  // 성만 남기고 마스킹: "김**"
  const masked_name = entry.name.charAt(0) + '**'

  const { error } = await supabase
    .from('event_entries')
    .update({ prize_paid: true, prize_description: prize_description.trim(), masked_name })
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true, masked_name })
}
