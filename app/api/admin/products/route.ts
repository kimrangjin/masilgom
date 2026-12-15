import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { generateSlug } from '@/lib/utils'

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  const supabase = createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name } = body

    if (!name) {
      return NextResponse.json({ error: '상품명은 필수입니다.' }, { status: 400 })
    }

    const slug = body.slug?.trim() || generateSlug(name)

    const supabase = createClient()
    const { data, error } = await supabase
      .from('products')
      .insert({
        type: body.type || 'influencer_available',
        name,
        slug,
        summary: body.summary ?? null,
        category: body.category ?? null,
        key_benefit: body.key_benefit ?? null,
        image_url: body.image_url ?? null,
        status: body.status || 'live',
        sort_order: body.sort_order ?? 0,
        store_price: body.store_price ?? null,
        group_price: body.group_price ?? null,
        payment_url: body.payment_url ?? null,
        reels_url: body.reels_url ?? null,
        end_date: body.end_date ?? null,
        promo_text: body.promo_text ?? null,
        promo_images: body.promo_images ?? null,
        benefits: body.benefits ?? null,
        shipping_fee: body.shipping_fee ?? null,
        shipping_schedule: body.shipping_schedule ?? null,
        exchange_policy: body.exchange_policy ?? null,
        cs_contact: body.cs_contact ?? null,
        product_info: body.product_info ?? null,
        seller_info: body.seller_info ?? null,
        sale_url: body.sale_url ?? null,
        options: body.options ?? null,
        sales_record: body.sales_record ?? null,
        sample_support: body.sample_support ?? null,
        brand_handles_shipping: body.brand_handles_shipping ?? null,
        brand_handles_cs: body.brand_handles_cs ?? false,
        brand: body.brand ?? null,
      })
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
