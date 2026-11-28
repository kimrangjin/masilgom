import { createClient } from '@/lib/supabase/server'

const STATUS_LABEL: Record<string, string> = {
  pending:   '검토 대기',
  reviewing: '검토 중',
  accepted:  '수락',
  rejected:  '거절',
}
const STATUS_COLOR: Record<string, string> = {
  pending:   '#8a9e96',
  reviewing: '#e8a33d',
  accepted:  '#24493a',
  rejected:  '#c0392b',
}

export default async function ProposalsPage() {
  const supabase = await createClient()
  const { data: proposals } = await supabase
    .from('brand_proposals')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6" style={{ color: '#183328' }}>브랜드 제안서 목록</h1>

      {!proposals || proposals.length === 0 ? (
        <p className="text-sm" style={{ color: '#8a9e96' }}>접수된 제안서가 없습니다.</p>
      ) : (
        <div className="space-y-4">
          {proposals.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-5" style={{ border: '1px solid #eadcc2' }}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div>
                  <h2 className="font-bold text-base" style={{ color: '#183328' }}>{p.company_name}</h2>
                  <p className="text-xs mt-0.5" style={{ color: '#8a9e96' }}>
                    {new Date(p.created_at).toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' })}
                  </p>
                </div>
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full self-start"
                  style={{ background: STATUS_COLOR[p.status] + '22', color: STATUS_COLOR[p.status] }}>
                  {STATUS_LABEL[p.status] ?? p.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-3">
                <div><span className="font-bold" style={{ color: '#4d5f55' }}>담당자</span><br />{p.manager_name || '-'}</div>
                <div><span className="font-bold" style={{ color: '#4d5f55' }}>연락처</span><br />{p.phone || '-'}</div>
                <div><span className="font-bold" style={{ color: '#4d5f55' }}>이메일</span><br />{p.email || '-'}</div>
                <div><span className="font-bold" style={{ color: '#4d5f55' }}>사업자번호</span><br />{p.business_number || '-'}</div>
              </div>

              {p.products && p.products.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-bold mb-2" style={{ color: '#183328' }}>상품 목록</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr style={{ background: '#fff8ec' }}>
                          {['카테고리','상품명','소비자가','공구판매가','공급가/수수료','택배비','과세'].map(h => (
                            <th key={h} className="px-2 py-1.5 text-left font-bold" style={{ color: '#4d5f55', borderBottom: '1px solid #eadcc2' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {p.products.map((pr: Record<string, string>, i: number) => (
                          <tr key={i} style={{ borderBottom: '1px solid #f5ede0' }}>
                            <td className="px-2 py-1.5">{pr.category || '-'}</td>
                            <td className="px-2 py-1.5 font-medium">{pr.product_name || '-'}</td>
                            <td className="px-2 py-1.5">{pr.consumer_price || '-'}</td>
                            <td className="px-2 py-1.5">{pr.sale_price || '-'}</td>
                            <td className="px-2 py-1.5">{pr.commission || '-'}</td>
                            <td className="px-2 py-1.5">{pr.delivery_fee || '-'}</td>
                            <td className="px-2 py-1.5">{pr.tax_type || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {p.store_link && <div><span className="font-bold" style={{color:'#4d5f55'}}>스토어</span><br />
                  <a href={p.store_link} target="_blank" rel="noopener noreferrer" className="underline" style={{color:'#24493a'}}>{p.store_link}</a></div>}
                {p.delivery_schedule && <div><span className="font-bold" style={{color:'#4d5f55'}}>배송일정</span><br />{p.delivery_schedule}</div>}
                {p.courier && <div><span className="font-bold" style={{color:'#4d5f55'}}>택배사</span><br />{p.courier}</div>}
                {p.cs_contact && <div><span className="font-bold" style={{color:'#4d5f55'}}>CS 연락처</span><br />{p.cs_contact}</div>}
                {p.sample_available && <div><span className="font-bold" style={{color:'#4d5f55'}}>샘플 제공</span><br />{p.sample_available}</div>}
                {p.warehouse_address && <div className="sm:col-span-2"><span className="font-bold" style={{color:'#4d5f55'}}>출고지</span><br />{p.warehouse_address}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
