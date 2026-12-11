import { createAdminClient } from '@/lib/supabase/admin'

export default async function EventParticipantsSection({ eventId }: { eventId: string }) {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('event_entries')
    .select('name, created_at')
    .eq('event_id', eventId)
    .order('created_at', { ascending: false })
    .limit(30)

  if (!data || data.length === 0) return null

  const masked = data.map(e => ({
    name: e.name.charAt(0) + '**',
    date: new Date(e.created_at).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' }),
  }))

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단</h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>
          총 {data.length}명
        </span>
      </div>
      <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin' }}>
        {masked.map((p, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-2.5 rounded-xl" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold" style={{ color: '#183328' }}>{p.name}</span>
              <span className="text-xs" style={{ color: '#8a9e96' }}>구매인증 완료</span>
            </div>
            <span className="text-xs" style={{ color: '#b2bdb8' }}>{p.date}</span>
          </div>
        ))}
      </div>
    </div>
  )
}