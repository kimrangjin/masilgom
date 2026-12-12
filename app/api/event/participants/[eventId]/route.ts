import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

function maskHandle(handle: string) {
  if (handle.length <= 4) return handle
  const tail = Math.min(2, handle.length - 3)
  return handle.slice(0, 2) + '*'.repeat(handle.length - 2 - tail) + handle.slice(handle.length - tail)
}

export async function GET(req: NextRequest, { params }: { params: { eventId: string } }) {
  const { searchParams } = new URL(req.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = 10
  const offset = (page - 1) * limit

  const supabase = createAdminClient()
  const { data, count, error } = await supabase
    .from('event_entries')
    .select('instagram_handle, created_at', { count: 'exact' })
    .eq('event_id', params.eventId)
    .order('created_at', { ascending: true })
    .range(offset, offset + limit - 1)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const total = count ?? 0
  const items = (data ?? []).map((e, i) => ({
    number: offset + i + 1,
    name: '@' + maskHandle(e.instagram_handle || ''),
    date: new Date(e.created_at).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' }),
  }))

  return NextResponse.json({ items, total, page, totalPages: Math.ceil(total / limit) })
}
