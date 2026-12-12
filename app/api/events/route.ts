import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('events')
    .select('id, product_name, prize_description, prize_image_url, winner_count, status')
    .neq('status', 'hidden')
    .order('created_at', { ascending: false })
  return NextResponse.json(data ?? [])
}
