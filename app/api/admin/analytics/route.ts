import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    const cookieStore = cookies()
    const session = cookieStore.get('admin_session')
    if (!session || session.value !== 'authenticated') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createAdminClient()
    const days = Number(req.nextUrl.searchParams.get('days') ?? '14')

    const since = new Date()
    since.setDate(since.getDate() - days)

    const { data, error } = await supabase
      .from('page_views')
      .select('path, created_at')
      .gte('created_at', since.toISOString())
      .order('created_at', { ascending: true })

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const dailyMap: Record<string, number> = {}
    const pageMap: Record<string, number> = {}

    for (const row of data ?? []) {
      const date = row.created_at.slice(0, 10)
      dailyMap[date] = (dailyMap[date] ?? 0) + 1
      pageMap[row.path] = (pageMap[row.path] ?? 0) + 1
    }

    const daily = Object.entries(dailyMap)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date))

    const pages = Object.entries(pageMap)
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    const total = (data ?? []).length

    return NextResponse.json({ daily, pages, total })
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
