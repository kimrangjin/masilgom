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
  const { product_name, product_image_url, prize_description, prize_image_url, winner_count, prizes, start_date, end_date } = await req.json()
  if (!product_name?.trim()) return NextResponse.json({ error: '상품명을 입력해 주세요.' }, { status: 400 })

  // prizes 배열이 있으면 대표 경품/당첨자수는 첫 번째 항목으로
  const prizesArr = Array.isArray(prizes) && prizes.length > 0 ? prizes : null
  const repPrize = prizesArr ? prizesArr[0].description : (prize_description?.trim() || '')
  const repImage = prizesArr ? (prizesArr[0].image_url || null) : (prize_image_url || null)
  const repCount = prizesArr ? prizesArr.reduce((s: number, p: { count: number }) => s + Number(p.count), 0) : (Number(winner_count) || 1)

  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('events')
    .insert({
      product_name: product_name.trim(),
      product_image_url: product_image_url || null,
      prize_description: repPrize,
      prize_image_url: repImage,
      winner_count: repCount,
      prizes: prizesArr,
      start_date: start_date || null,
      end_date: end_date || null,
    })
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
