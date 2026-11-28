'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: '투표하면 반드시 구매해야 하나요?',
    a: '아니요. 투표는 수요를 확인하기 위한 의사 표시이며 구매 약속이 아닙니다. 공구가 열려도 구매 여부는 자유롭게 결정하실 수 있어요.',
  },
  {
    q: '모든 상품이 공구로 열리나요?',
    a: '수요와 제조사 협의 결과에 따라 달라집니다. 진행 상황은 상품 카드의 상태 표시로 안내합니다.',
  },
  {
    q: '공구가 열리면 어떻게 알 수 있나요?',
    a: '카카오톡 채널을 추가해 두시면 오픈 일정과 공구 소식을 가장 먼저 보내드립니다.',
  },
  {
    q: '상품을 직접 요청할 수 있나요?',
    a: '네! 아래 상품 요청 폼에 상품명과 링크를 남겨주시면 목록에 올려 수요를 확인해 드립니다.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-3">
      {FAQS.map((faq, i) => (
        <div
          key={i}
          className="rounded-[16px] overflow-hidden border"
          style={{borderColor:'#eadcc2'}}
        >
          <button
            className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-sm transition-colors hover:bg-cream"
            style={{color:'#183328'}}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{faq.q}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4d5f55"
              strokeWidth="2"
              strokeLinecap="round"
              className="flex-shrink-0 ml-3 transition-transform duration-200"
              style={{transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)'}}
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          {open === i && (
            <div className="px-5 pb-4">
              <p className="text-sm leading-relaxed" style={{color:'#4d5f55'}}>{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
