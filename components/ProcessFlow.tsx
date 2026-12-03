const STEPS = [
  { num: '01', title: 'DM 문의', desc: '상품 DM으로 취급 여부 확인' },
  { num: '02', title: '상세내역 전달', desc: '공구가·조건·계약서 공유' },
  { num: '03', title: '샘플 확인', desc: '샘플 발송 및 콘텐츠 준비' },
  { num: '04', title: '일정 확정', desc: '공구 오픈일·마감일 조율' },
  { num: '05', title: '공구 오픈', desc: '인스타·스토리·링크 공유' },
  { num: '06', title: '정산', desc: '마감 후 정산 완료' },
]

export default function ProcessFlow() {
  return (
    <section className="py-16" style={{background:'#183328'}}>
      <div className="container-main">
        <div className="mb-10">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#f2b866'}}>HOW IT WORKS</p>
          <h2 className="text-3xl text-white">공구 진행 절차</h2>
        </div>

        {/* 데스크톱: 가로 흐름 */}
        <div className="hidden md:flex items-start gap-0">
          {STEPS.map((step, i) => (
            <div key={step.num} className="flex items-start flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-base font-bold mb-4 flex-shrink-0"
                  style={{background:'#f2b866', color:'#183328'}}
                >
                  {step.num}
                </div>
                <p className="text-base font-bold text-white text-center mb-1.5">{step.title}</p>
                <p className="text-sm text-center leading-relaxed" style={{color:'#8aad9d'}}>{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-shrink-0 mt-5 mx-1" style={{color:'#2f5e4b'}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 모바일: 세로 목록 */}
        <div className="md:hidden flex flex-col gap-5">
          {STEPS.map((step) => (
            <div key={step.num} className="flex items-start gap-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{background:'#f2b866', color:'#183328'}}
              >
                {step.num}
              </div>
              <div className="pt-1">
                <p className="text-base font-bold text-white mb-1">{step.title}</p>
                <p className="text-sm" style={{color:'#8aad9d'}}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
