import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  const supabase = createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*, votes(count)')
    .order('display_order', { ascending: true })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  type ProductRow = { votes: { count: number }[]; [key: string]: unknown }
  const products = (data as ProductRow[]).map((item) => ({
    ...item,
    vote_count: item.votes?.[0]?.count ?? 0,
  }))

  return NextResponse.json(products)
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, description, image_url, status, display_order } = body

    if (!name) {
      return NextResponse.json({ error: '상품명은 필수입니다.' }, { status: 400 })
    }

    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .insert({ name, description, image_url, status: status || '수요 조사 중', display_order: display_order ?? 0 })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
