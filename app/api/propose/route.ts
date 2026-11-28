import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      company_name, business_number, representative, manager_name,
      business_type, phone, email, products, store_link,
      delivery_schedule, courier, delivery_fee, jeju_fee, return_fee, combined_delivery,
      product_info_notice, shipping_lead_time, cs_contact, warehouse_address, sample_available,
    } = body

    if (!company_name?.trim() || !email?.trim()) {
      return NextResponse.json({ error: '상호명과 이메일은 필수입니다.' }, { status: 400 })
    }

    const supabase = await createClient()
    const { error } = await supabase.from('brand_proposals').insert({
      company_name, business_number, representative, manager_name,
      business_type, phone, email,
      products: products || [],
      store_link,
      delivery_schedule, courier, delivery_fee, jeju_fee, return_fee, combined_delivery,
      product_info_notice, shipping_lead_time, cs_contact, warehouse_address, sample_available,
      status: 'pending',
    })

    if (error) throw error
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 })
  }
}
