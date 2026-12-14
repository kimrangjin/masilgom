import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  try {
    if (!isAdminAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createClient()
    const startParam = req.nextUrl.searchParams.get('start')
    const endParam = req.nextUrl.searchParams.get('end')

    let sinceISO: string
    let untilISO: string

    if (startParam && endParam) {
      // KST 날짜 범위를 UTC ISO로 변환 (KST = UTC+9)
      sinceISO = new Date(`${startParam}T00:00:00+09:00`).toISOString()
      untilISO = new Date(`${endParam}T23:59:59+09:00`).toISOString()
    } else {
      const days = Number(req.nextUrl.searchParams.get('days') ?? '14')
      const since = new Date()
      since.setDate(since.getDate() - days)
      sinceISO = since.toISOString()
      untilISO = new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('page_views')
      .select('path, created_at')
      .gte('created_at', sinceISO)
      .lte('created_at', untilISO)
      .order('created_at', { ascending: true })

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    const dailyMap: Record<string, number> = {}
    const pageMap: Record<string, number> = {}

    for (const row of data ?? []) {
      // created_at은 항상 UTC ISO 문자열. 명시적으로 'Z' suffix 붙여 UTC로 강제 파싱
      const raw = row.created_at.replace(' ', 'T').replace(/([+-]\d{2}:?\d{2}|Z)$/, '') + 'Z'
      const utcMs = new Date(raw).getTime()
      const kstDate = new Date(utcMs + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
      dailyMap[kstDate] = (dailyMap[kstDate] ?? 0) + 1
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
