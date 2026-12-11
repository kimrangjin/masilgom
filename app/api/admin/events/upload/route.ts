import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) return NextResponse.json({ error: '인증 필요' }, { status: 401 })
  const formData = await req.formData()
  const file = formData.get('file') as File
  if (!file) return NextResponse.json({ error: '파일이 없습니다.' }, { status: 400 })
  const supabase = createAdminClient()
  const bucket = process.env.NEXT_PUBLIC_STORAGE_BUCKET!
  const ext = file.name.split('.').pop() ?? 'jpg'
  const path = `events/${Date.now()}.${ext}`
  const bytes = await file.arrayBuffer()
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, bytes, { contentType: file.type, upsert: true })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(data.path)
  return NextResponse.json({ url: publicUrl })
}
