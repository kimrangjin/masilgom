'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: '공구 진행을 어떻게 신청하나요?',
    a: '아래 DM 문의하기 버튼을 눌러 인스타그램 DM으로 연락해 주세요. 취급 상품과 공구가를 확인한 후 상세내역을 보내드립니다.',
  },
  {
    q: '샘플을 받아볼 수 있나요?',
    a: '상품에 따라 샘플 발송이 가능합니다. DM 문의 후 샘플 수량과 발송 조건을 별도로 안내해 드립니다.',
  },
  {
    q: '배송·CS·교환·환불은 누가 담당하나요?',
    a: '배송·CS·교환·환불은 고객센터로 문의 부탁드립니다.',
  },
  {
    q: '수수료는 어떻게 되나요?',
    a: '수수료 구조는 상품 카테고리와 판매 조건에 따라 달라집니다. DM으로 문의해 주시면 구체적인 조건을 안내해 드립니다.',
  },
  {
    q: '정산은 언제 이루어지나요?',
    a: '공구 마감 후 발송 완료 시점을 기준으로 정산이 진행됩니다. 정산 주기와 방법은 계약 시 함께 안내해 드립니다.',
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
            className="w-full flex items-center justify-between px-5 py-5 text-left font-medium text-base transition-colors hover:bg-cream"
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
              <p className="text-base leading-relaxed" style={{color:'#4d5f55'}}>{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
