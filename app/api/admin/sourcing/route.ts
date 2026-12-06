import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('sourcing_logs')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }
  try {
    const body = await req.json()
    const supabase = createClient()
    const { data, error } = await supabase
      .from('sourcing_logs')
      .insert({
        name: body.name,
        tax_type: body.tax_type ?? '과세',
        supply_price: body.supply_price ?? null,
        retail_price: body.retail_price ?? null,
        discount_rate: body.discount_rate ?? null,
        commission_rate: body.commission_rate ?? null,
        is_manual_price: body.is_manual_price ?? false,
        group_price: body.group_price ?? null,
        net_margin_pretax: body.net_margin_pretax ?? null,
        margin_rate: body.margin_rate ?? null,
        final_margin: body.final_margin ?? null,
        max_supply_margin: body.max_supply_margin ?? null,
        max_supply_retail: body.max_supply_retail ?? null,
        margin_verdict: body.margin_verdict ?? null,
        sourcing_verdict: body.sourcing_verdict ?? null,
        memo: body.memo ?? null,
        status: body.status ?? '검토중',
      })
      .select()
      .single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json(data, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
