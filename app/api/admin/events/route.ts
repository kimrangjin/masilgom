import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function GET() {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('events')
    .select('id, product_name, prize_description, prize_image_url, winner_count, is_active, status, created_at')
    .order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const { product_name, prize_description, prize_image_url, winner_count } = await req.json()
  if (!product_name?.trim() || !prize_description?.trim()) {
    return NextResponse.json({ error: '상품명과 경품 내역을 입력해 주세요.' }, { status: 400 })
  }
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('events')
    .insert({
      product_name: product_name.trim(),
      prize_description: prize_description.trim(),
      prize_image_url: prize_image_url || null,
      winner_count: Number(winner_count) || 1,
    })
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
