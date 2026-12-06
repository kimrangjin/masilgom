'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// ─── 상수 ────────────────────────────────────────────────────
const PAYMENT_FEE_RATE = 0.035
const INCOME_TAX_RATE = 0.18
const TARGET_FINAL_MARGIN_RATE = 0.20
const COMMISSION_RATE_RANGE = [28, 29, 30, 31, 33]
const QTYS = [1, 50, 100, 200, 300, 400, 1000, 5000]

function rw(n: number) { return Math.round(n) }

// ─── 공급가 방식 계산 ─────────────────────────────────────────
interface SupplyResult {
  groupPrice: number; actualDiscount: number
  influencerFee: number; paymentFee: number; settlement: number
  supplyAmount?: number; supplyVat?: number; salesVat?: number; vatPayment?: number
  netMarginPretax: number; marginRate: number; incomeTax: number; finalMargin: number
  maxSupplyMargin: number; maxSupplyRetail: number
  marginVerdict: '적합' | '부적합'; sourcingVerdict: '적합' | '협상필요(공급가↓)'
  qtyMargins: { qty: number; amount: number }[]
  needCommissionForTarget: number  // 목표순이익 달성 필요 수수료율
  needCommissionForParity: number  // 공급가 방식과 동일 마진 필요율
}

function calcSupply(
  taxType: '과세' | '면세',
  supplyPrice: number, retailPrice: number,
  discountRate: number, commissionRate: number,
  isManual: boolean, manualGroupPrice: number,
): SupplyResult | null {
  if (!supplyPrice || !retailPrice) return null
  const groupPrice = isManual ? manualGroupPrice : rw(retailPrice * (1 - discountRate / 100))
  if (!groupPrice) return null

  const actualDiscount = ((retailPrice - groupPrice) / retailPrice) * 100
  const influencerFee = rw(groupPrice * commissionRate / 100)
  const paymentFee = rw(groupPrice * PAYMENT_FEE_RATE)
  const settlement = groupPrice - influencerFee - paymentFee

  let netMarginPretax: number
  let supplyAmount: number | undefined, supplyVat: number | undefined
  let salesVat: number | undefined, vatPayment: number | undefined
  let maxSupplyMargin: number

  if (taxType === '과세') {
    supplyAmount = rw(supplyPrice / 1.1)
    supplyVat = supplyPrice - supplyAmount
    salesVat = rw(groupPrice / 11)
    vatPayment = salesVat - supplyVat
    netMarginPretax = settlement - supplyPrice - vatPayment
    const targetNet = groupPrice * TARGET_FINAL_MARGIN_RATE / (1 - INCOME_TAX_RATE)
    maxSupplyMargin = rw((settlement - salesVat - targetNet) * 11 / 10)
  } else {
    netMarginPretax = settlement - supplyPrice
    const targetNet = groupPrice * TARGET_FINAL_MARGIN_RATE / (1 - INCOME_TAX_RATE)
    maxSupplyMargin = rw(settlement - targetNet)
  }

  const maxSupplyRetail = rw(retailPrice * 0.5)
  const marginRate = (netMarginPretax / groupPrice) * 100
  const incomeTax = rw(Math.max(0, netMarginPretax) * INCOME_TAX_RATE)
  const finalMargin = netMarginPretax - incomeTax

  // 판매수수료 방식 역산: 목표(세후20%) 달성 필요 수수료율
  // 수수료 순액(부가세제외) = 내마진(세전) + 인플루언서수수료
  // 수수료(부가세포함) = 수수료순액 × 11/10, 수수료율 = 수수료(포함) / groupPrice
  const targetNet20 = groupPrice * TARGET_FINAL_MARGIN_RATE / (1 - INCOME_TAX_RATE)
  const needNetAmount20 = targetNet20 + influencerFee  // 과세 기준
  const needCommissionForTarget = taxType === '과세'
    ? (needNetAmount20 * 11 / 10) / groupPrice * 100
    : (targetNet20 + influencerFee) / groupPrice * 100

  // 공급가 방식과 동일 마진(finalMargin) 달성 필요 수수료율
  const parityNet = finalMargin / (1 - INCOME_TAX_RATE) + influencerFee
  const needCommissionForParity = taxType === '과세'
    ? (parityNet * 11 / 10) / groupPrice * 100
    : (parityNet) / groupPrice * 100

  return {
    groupPrice, actualDiscount, influencerFee, paymentFee, settlement,
    supplyAmount, supplyVat, salesVat, vatPayment,
    netMarginPretax, marginRate, incomeTax, finalMargin,
    maxSupplyMargin, maxSupplyRetail,
    marginVerdict: marginRate >= 10 ? '적합' : '부적합',
    sourcingVerdict: supplyPrice > maxSupplyMargin ? '협상필요(공급가↓)' : '적합',
    qtyMargins: QTYS.map(qty => ({ qty, amount: netMarginPretax * qty })),
    needCommissionForTarget,
    needCommissionForParity,
  }
}

// ─── 판매수수료 방식 계산 ─────────────────────────────────────
interface CommissionResult {
  commissionGross: number    // 판매수수료 입금액(부가세포함)
  commissionVat: number      // 수수료 부가세
  commissionNet: number      // 수수료 순액(부가세제외)
  influencerFee: number      // 인플루언서 수수료
  paymentFee: number         // 결제수수료(우리 부담 시)
  netMarginPretax: number    // 내마진(세전)
  incomeTax: number
  netProfit: number          // 순이익(세후)
  netProfitRate: number      // 순이익률(판매가 대비)
  supplyParityMargin: number // 공급가 방식 세후마진(비교용)
  diff: number               // 차이
  qtyProfits: { qty: number; amount: number }[]
  rateTable: { rate: number; profit: number; profitRate: number; diff: number }[]
}

function calcCommission(
  taxType: '과세' | '면세',
  groupPrice: number,
  influencerRate: number,          // 인플루언서 수수료율 %
  commissionBasis: '판매가' | '받은수수료', // 인플루언서 계산 기준
  paymentFeePayer: '브랜드사' | '우리',
  brandCommissionRate: number,     // 브랜드사 판매수수료율 %
  supplyFinalMargin: number | null, // 공급가 방식 세후마진(비교용)
): CommissionResult | null {
  if (!groupPrice || !brandCommissionRate) return null

  const commissionGross = rw(groupPrice * brandCommissionRate / 100)

  let commissionVat = 0, commissionNet = 0
  if (taxType === '과세') {
    commissionVat = rw(commissionGross / 11)
    commissionNet = commissionGross - commissionVat
  } else {
    commissionNet = commissionGross
  }

  const paymentFee = paymentFeePayer === '우리' ? rw(groupPrice * PAYMENT_FEE_RATE) : 0

  let influencerFee: number
  if (commissionBasis === '판매가') {
    influencerFee = rw(groupPrice * influencerRate / 100)
  } else {
    influencerFee = rw(commissionGross * influencerRate / 100)
  }

  const netMarginPretax = commissionNet - influencerFee - paymentFee
  const incomeTax = rw(Math.max(0, netMarginPretax) * INCOME_TAX_RATE)
  const netProfit = netMarginPretax - incomeTax
  const netProfitRate = (netProfit / groupPrice) * 100
  const supplyParityMargin = supplyFinalMargin ?? 0
  const diff = netProfit - supplyParityMargin

  const qtyProfits = QTYS.map(qty => ({ qty, amount: netProfit * qty }))

  const rateTable = COMMISSION_RATE_RANGE.map(rate => {
    const cGross = rw(groupPrice * rate / 100)
    const cNet = taxType === '과세' ? cGross - rw(cGross / 11) : cGross
    const iFee = commissionBasis === '판매가'
      ? rw(groupPrice * influencerRate / 100)
      : rw(cGross * influencerRate / 100)
    const nm = cNet - iFee - paymentFee
    const tax = rw(Math.max(0, nm) * INCOME_TAX_RATE)
    const profit = nm - tax
    return { rate, profit, profitRate: (profit / groupPrice) * 100, diff: profit - supplyParityMargin }
  })

  return {
    commissionGross, commissionVat, commissionNet, influencerFee, paymentFee,
    netMarginPretax, incomeTax, netProfit, netProfitRate,
    supplyParityMargin, diff, qtyProfits, rateTable,
  }
}

// ─── 포맷 ───────────────────────────────────────────────────
function fw(n: number | null | undefined) {
  if (n == null) return '-'
  return n.toLocaleString('ko-KR') + '원'
}
function fp(n: number | null | undefined, d = 1) {
  if (n == null) return '-'
  return n.toFixed(d) + '%'
}
function fqty(n: number) {
  if (Math.abs(n) >= 100000000) return (n / 100000000).toFixed(0) + '억'
  if (Math.abs(n) >= 10000) return (n / 10000).toFixed(0) + '만'
  return n.toLocaleString('ko-KR')
}
function fdate(s: string) {
  return new Date(s).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}
function signColor(n: number) { return n >= 0 ? '#1a6b3a' : '#c0392b' }

// ─── 타입 ───────────────────────────────────────────────────
const SOURCING_STATUSES = ['검토중', '협상중', '진행', '보류', '탈락'] as const
type SourcingStatus = typeof SOURCING_STATUSES[number]

interface SourcingLog {
  id: string; name: string; tax_type: '과세' | '면세'
  supply_price: number | null; retail_price: number | null
  discount_rate: number | null; commission_rate: number | null
  is_manual_price: boolean; group_price: number | null
  net_margin_pretax: number | null; margin_rate: number | null; final_margin: number | null
  max_supply_margin: number | null; max_supply_retail: number | null
  margin_verdict: string | null; sourcing_verdict: string | null
  memo: string | null; status: SourcingStatus; created_at: string; updated_at: string
}

const cls = "w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-700"
const st = { borderColor: '#eadcc2' }

// ─── 공통 UI 컴포넌트 ─────────────────────────────────────────
function ToggleGroup({ options, value, onChange }: {
  options: string[]; value: string; onChange: (v: string) => void
}) {
  return (
    <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: '#f0ebe0' }}>
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)}
          className="flex-1 py-1.5 text-xs font-medium rounded-md transition-colors"
          style={value === o ? { background: 'white', color: '#183328', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' } : { color: '#8a9e96' }}>
          {o}
        </button>
      ))}
    </div>
  )
}

function Row({ label, value, sub, dimLabel }: { label: string; value: string; sub?: string; dimLabel?: boolean }) {
  const isNeg = value.startsWith('-')
  return (
    <div className="flex justify-between items-baseline py-1.5 border-b" style={{ borderColor: '#f9f7f0' }}>
      <span className="text-xs" style={{ color: dimLabel ? '#aaa' : '#4d5f55' }}>{label}</span>
      <div className="text-right">
        <span className="text-sm font-medium" style={{ color: isNeg ? '#c0392b' : '#183328' }}>{value}</span>
        {sub && <p className="text-xs" style={{ color: '#8a9e96' }}>{sub}</p>}
      </div>
    </div>
  )
}

function Stat({ label, value, sub, highlight }: { label: string; value: string; sub?: string; highlight?: 'green' | 'red' | 'yellow' }) {
  const bg = highlight === 'green' ? '#e6f4ed' : highlight === 'red' ? '#fde8e8' : highlight === 'yellow' ? '#fff8ec' : '#f0f7f3'
  const vc = highlight === 'red' ? '#c0392b' : '#183328'
  return (
    <div className="p-3 rounded-xl" style={{ background: bg }}>
      <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>{label}</p>
      <p className="text-lg font-bold" style={{ color: vc }}>{value}</p>
      {sub && <p className="text-xs mt-0.5" style={{ color: '#8a9e96' }}>{sub}</p>}
    </div>
  )
}

// ─── 메인 컴포넌트 ───────────────────────────────────────────
export default function SourcingPage() {
  const router = useRouter()

  // 계산기 입력
  const [taxType, setTaxType] = useState<'과세' | '면세'>('과세')
  const [name, setName] = useState('')
  const [supplyPrice, setSupplyPrice] = useState('')
  const [retailPrice, setRetailPrice] = useState('')
  const [discountRate, setDiscountRate] = useState('10')
  const [commissionRate, setCommissionRate] = useState('15')
  const [isManual, setIsManual] = useState(false)
  const [manualGroupPrice, setManualGroupPrice] = useState('')

  // 판매수수료 방식 입력
  const [commissionBasis, setCommissionBasis] = useState<'판매가' | '받은수수료'>('판매가')
  const [paymentFeePayer, setPaymentFeePayer] = useState<'브랜드사' | '우리'>('브랜드사')
  const [brandCommissionRate, setBrandCommissionRate] = useState('32')

  // 저장 관련
  const [memo, setMemo] = useState('')
  const [savingStatus, setSavingStatus] = useState<SourcingStatus>('검토중')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  // 소싱 목록
  const [logs, setLogs] = useState<SourcingLog[]>([])
  const [logsLoading, setLogsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<SourcingStatus | 'all'>('all')
  const [editingMemo, setEditingMemo] = useState<string | null>(null)
  const [memoValue, setMemoValue] = useState('')

  // ─── 계산 ─────────────────────────────────────────────────
  const supplyResult = useMemo(() => calcSupply(
    taxType,
    parseFloat(supplyPrice) || 0,
    parseFloat(retailPrice) || 0,
    parseFloat(discountRate) || 0,
    parseFloat(commissionRate) || 0,
    isManual,
    parseFloat(manualGroupPrice) || 0,
  ), [taxType, supplyPrice, retailPrice, discountRate, commissionRate, isManual, manualGroupPrice])

  const commissionResult = useMemo(() => calcCommission(
    taxType,
    (supplyResult?.groupPrice ?? parseFloat(manualGroupPrice)) || 0,
    parseFloat(commissionRate) || 0,
    commissionBasis,
    paymentFeePayer,
    parseFloat(brandCommissionRate) || 0,
    supplyResult?.finalMargin ?? null,
  ), [taxType, supplyResult, commissionRate, commissionBasis, paymentFeePayer, brandCommissionRate, manualGroupPrice])

  // ─── 데이터 ─────────────────────────────────────────────────
  const fetchLogs = useCallback(async () => {
    setLogsLoading(true)
    try {
      const res = await fetch('/api/admin/sourcing')
      if (res.status === 401) { router.push('/masilgom-manage'); return }
      const data = await res.json()
      setLogs(Array.isArray(data) ? data : [])
    } finally { setLogsLoading(false) }
  }, [router])

  useEffect(() => { fetchLogs() }, [fetchLogs])

  const handleSave = async () => {
    if (!name) { setSaveMsg('상품명을 입력하세요.'); return }
    setSaving(true); setSaveMsg('')
    try {
      const res = await fetch('/api/admin/sourcing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, tax_type: taxType,
          supply_price: parseFloat(supplyPrice) || null,
          retail_price: parseFloat(retailPrice) || null,
          discount_rate: parseFloat(discountRate) || null,
          commission_rate: parseFloat(commissionRate) || null,
          is_manual_price: isManual,
          group_price: supplyResult?.groupPrice ?? null,
          net_margin_pretax: supplyResult?.netMarginPretax ?? null,
          margin_rate: supplyResult?.marginRate ?? null,
          final_margin: supplyResult?.finalMargin ?? null,
          max_supply_margin: supplyResult?.maxSupplyMargin ?? null,
          max_supply_retail: supplyResult?.maxSupplyRetail ?? null,
          margin_verdict: supplyResult?.marginVerdict ?? null,
          sourcing_verdict: supplyResult?.sourcingVerdict ?? null,
          memo: memo || null, status: savingStatus,
        }),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      setSaveMsg('저장 완료!')
      await fetchLogs()
    } catch (e) {
      setSaveMsg('오류: ' + (e instanceof Error ? e.message : String(e)))
    } finally { setSaving(false) }
  }

  const handleLoad = (log: SourcingLog) => {
    setName(log.name); setTaxType(log.tax_type ?? '과세')
    setSupplyPrice(log.supply_price?.toString() ?? '')
    setRetailPrice(log.retail_price?.toString() ?? '')
    setDiscountRate(log.discount_rate?.toString() ?? '10')
    setCommissionRate(log.commission_rate?.toString() ?? '15')
    setIsManual(log.is_manual_price ?? false)
    setManualGroupPrice(log.is_manual_price ? (log.group_price?.toString() ?? '') : '')
    setMemo(log.memo ?? ''); setSavingStatus(log.status ?? '검토중'); setSaveMsg('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: string, logName: string) => {
    if (!window.confirm(`"${logName}" 소싱 로그를 삭제하시겠습니까?`)) return
    await fetch(`/api/admin/sourcing/${id}`, { method: 'DELETE' })
    setLogs(prev => prev.filter(l => l.id !== id))
  }

  const handleStatusChange = async (id: string, status: SourcingStatus) => {
    await fetch(`/api/admin/sourcing/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    setLogs(prev => prev.map(l => l.id === id ? { ...l, status } : l))
  }

  const handleMemoSave = async (id: string) => {
    await fetch(`/api/admin/sourcing/${id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ memo: memoValue }),
    })
    setLogs(prev => prev.map(l => l.id === id ? { ...l, memo: memoValue } : l))
    setEditingMemo(null)
  }

  const handleReset = () => {
    setName(''); setSupplyPrice(''); setRetailPrice('')
    setDiscountRate('10'); setCommissionRate('15')
    setIsManual(false); setManualGroupPrice(''); setMemo('')
    setSavingStatus('검토중'); setSaveMsg('')
    setBrandCommissionRate('32')
  }

  const handleCopy = () => {
    if (!supplyResult) return
    const lines = [
      `[마실곰 공구 마진 — ${name || '미입력'}] (${taxType})`,
      `공급가: ${fw(parseFloat(supplyPrice))} / 소비자가: ${fw(parseFloat(retailPrice))}`,
      `공동구매가: ${fw(supplyResult.groupPrice)} (실할인 ${fp(supplyResult.actualDiscount)})`,
      `내마진(세전): ${fw(supplyResult.netMarginPretax)} (${fp(supplyResult.marginRate)})`,
      `최종마진(세후): ${fw(supplyResult.finalMargin)}`,
      `마진 판정: ${supplyResult.marginVerdict} / 소싱 판정: ${supplyResult.sourcingVerdict}`,
      `최종 공급가 상한: ${fw(supplyResult.maxSupplyMargin)} (마진) / ${fw(supplyResult.maxSupplyRetail)} (정가50%)`,
      commissionResult ? `판매수수료 방식(${brandCommissionRate}%): 순이익 ${fw(commissionResult.netProfit)} (${fp(commissionResult.netProfitRate)})` : '',
      memo ? `메모: ${memo}` : '',
    ].filter(Boolean).join('\n')
    navigator.clipboard.writeText(lines)
    setSaveMsg('클립보드 복사 완료!')
  }

  const filteredLogs = logs.filter(l => {
    const matchSearch = !search || l.name.includes(search) || (l.memo ?? '').includes(search)
    const matchStatus = filterStatus === 'all' || l.status === filterStatus
    return matchSearch && matchStatus
  })

  const r = supplyResult
  const cr = commissionResult

  // ─── 렌더 ───────────────────────────────────────────────────
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>🧮 소싱 마진 계산기</h1>
          <p className="text-sm mt-1" style={{ color: '#4d5f55' }}>공급가 입력 → 마진 계산 → 소싱 로그 저장</p>
        </div>
        <Link href="/masilgom-manage/dashboard"
          className="text-sm border px-4 py-2 rounded-lg"
          style={{ borderColor: '#eadcc2', color: '#4d5f55' }}>
          ← 대시보드
        </Link>
      </div>

      {/* ═══ 계산기 (엑셀 스타일) ═══ */}
      <div className="bg-white border rounded-2xl overflow-hidden mb-6" style={st}>
        {/* 과세/면세 탭 */}
        <div className="flex border-b" style={{ borderColor: '#eadcc2' }}>
          {(['과세', '면세'] as const).map(t => (
            <button key={t} onClick={() => setTaxType(t)}
              className="flex-1 py-2.5 text-sm font-medium transition-colors"
              style={taxType === t
                ? { background: '#183328', color: 'white' }
                : { background: '#f9f7f0', color: '#4d5f55' }}>
              {t}상품
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{ fontSize: '13px' }}>
            {/* ── 입력 헤더 ── */}
            <thead>
              <tr>
                <th colSpan={2} style={{ padding: '6px 12px', background: '#d4e6d4', border: '1px solid #9ec4a0', color: '#1a3d1a', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em' }}>
                  📥 상품 입력
                </th>
              </tr>
            </thead>
            <tbody>
              {/* 상품명 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', width: '38%', color: '#4d5f55', fontWeight: 500, whiteSpace: 'nowrap' }}>상품명(옵션명)</td>
                <td style={{ padding: '4px 8px', border: '1px solid #e0ead0' }}>
                  <input value={name} onChange={e => setName(e.target.value)} placeholder="예: 베르데 엑스트라버진 올리브오일 1L"
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', fontWeight: 700, color: '#111' }} />
                </td>
              </tr>
              {/* 공급가 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>
                  공급가 ({taxType === '과세' ? '부가세포함' : '면세'}) 원
                </td>
                <td style={{ padding: '4px 8px', border: '1px solid #e0ead0' }}>
                  <input type="number" value={supplyPrice} onChange={e => setSupplyPrice(e.target.value)} placeholder="예: 11050"
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', textAlign: 'right', fontWeight: 700, color: '#111' }} />
                </td>
              </tr>
              {/* 소비자가 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>소비자가 (정가) 원</td>
                <td style={{ padding: '4px 8px', border: '1px solid #e0ead0' }}>
                  <input type="number" value={retailPrice} onChange={e => setRetailPrice(e.target.value)} placeholder="예: 19800"
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', textAlign: 'right', fontWeight: 700, color: '#111' }} />
                </td>
              </tr>
              {/* 목표할인율 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>목표할인율 %</td>
                <td style={{ padding: '4px 8px', border: '1px solid #e0ead0' }}>
                  <input type="number" value={discountRate} onChange={e => setDiscountRate(e.target.value)} placeholder="10" disabled={isManual}
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', textAlign: 'right', opacity: isManual ? 0.4 : 1, fontWeight: 700, color: '#111' }} />
                </td>
              </tr>
              {/* 인플루언서 수수료율 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>인플루언서 수수료율 %</td>
                <td style={{ padding: '4px 8px', border: '1px solid #e0ead0' }}>
                  <input type="number" value={commissionRate} onChange={e => setCommissionRate(e.target.value)} placeholder="15"
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', textAlign: 'right', fontWeight: 700, color: '#111' }} />
                </td>
              </tr>
              {/* 공동구매가 직접 입력 */}
              <tr>
                <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#4d5f55', fontWeight: 500 }}>공동구매가 직접 입력</td>
                <td style={{ padding: '6px 8px', border: '1px solid #e0ead0' }}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={isManual} onChange={e => setIsManual(e.target.checked)} className="w-4 h-4 accent-green-800" />
                    <span style={{ fontSize: 12, color: '#8a9e96' }}>체크 시 아래 직접 입력</span>
                  </label>
                </td>
              </tr>
              {isManual && (
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#fffbf0', color: '#b07b1a', fontWeight: 500 }}>공동구매 판매가 (직접) 원</td>
                  <td style={{ padding: '4px 8px', border: '1px solid #e0ead0', background: '#fffbf0' }}>
                    <input type="number" value={manualGroupPrice} onChange={e => setManualGroupPrice(e.target.value)} placeholder="직접 입력"
                      style={{ width: '100%', border: 'none', outline: 'none', fontSize: 13, background: 'transparent', textAlign: 'right' }} />
                  </td>
                </tr>
              )}

              {/* ── 결과 헤더 ── */}
              {r && <>
                <tr>
                  <th colSpan={2} style={{ padding: '6px 12px', background: '#d4e6d4', border: '1px solid #9ec4a0', color: '#1a3d1a', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em' }}>
                    📊 계산 결과
                  </th>
                </tr>
                {/* 판정 */}
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>마진 판정</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0' }}>
                    <span style={{ padding: '2px 10px', borderRadius: 4, fontWeight: 700, fontSize: 13,
                      background: r.marginVerdict === '적합' ? '#e6f4ed' : '#fde8e8',
                      color: r.marginVerdict === '적합' ? '#1a6b3a' : '#c0392b',
                      border: `1px solid ${r.marginVerdict === '적합' ? '#a8d8b0' : '#f5b8b8'}` }}>
                      {r.marginVerdict}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>소싱 판정</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0' }}>
                    <span style={{ padding: '2px 10px', borderRadius: 4, fontWeight: 700, fontSize: 13,
                      background: r.sourcingVerdict === '적합' ? '#e6f4ed' : '#fde8e8',
                      color: r.sourcingVerdict === '적합' ? '#1a6b3a' : '#c0392b',
                      border: `1px solid ${r.sourcingVerdict === '적합' ? '#a8d8b0' : '#f5b8b8'}` }}>
                      {r.sourcingVerdict}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>공동구매가</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0', textAlign: 'right', fontWeight: 800, color: '#111' }}>
                    {fw(r.groupPrice)} <span style={{ color: '#666', fontWeight: 500, fontSize: 12 }}>실할인 {fp(r.actualDiscount)}</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>내마진 (세전) · 마진율</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0', textAlign: 'right', fontWeight: 800, color: '#111' }}>
                    {fw(r.netMarginPretax)} <span style={{ color: (r.marginRate ?? 0) >= 10 ? '#1a6b3a' : '#c0392b', fontWeight: 700, fontSize: 12 }}>{fp(r.marginRate)}</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#f5faf5', color: '#111', fontWeight: 700 }}>최종마진 (세후)</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0', textAlign: 'right', fontWeight: 800, color: '#111' }}>{fw(r.finalMargin)}</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 12px', border: '1px solid #e0ead0', background: '#fffbf0', color: '#b07b1a', fontWeight: 500 }}>최종 공급가 상한</td>
                  <td style={{ padding: '6px 8px', border: '1px solid #e0ead0', background: '#fffbf0', textAlign: 'right', fontWeight: 700, color: '#b07b1a' }}>
                    {fw(r.maxSupplyMargin)} <span style={{ color: '#8a9e96', fontWeight: 400, fontSize: 12 }}>마진기준 / 정가기준 {fw(r.maxSupplyRetail)}</span>
                  </td>
                </tr>

                {/* ── 상세 계산 헤더 ── */}
                <tr>
                  <th colSpan={2} style={{ padding: '6px 12px', background: '#d4e6d4', border: '1px solid #9ec4a0', color: '#1a3d1a', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em' }}>
                    🔢 상세 계산 내역
                  </th>
                </tr>
                {[
                  ['공동구매 판매가', fw(r.groupPrice), false, false],
                  [`인플루언서 수수료 (${commissionRate}%)`, `-${fw(r.influencerFee)}`, true, false],
                  ['결제수수료 (3.5%)', `-${fw(r.paymentFee)}`, true, false],
                  ['정산입금', fw(r.settlement), false, true],
                  ...(taxType === '과세' ? [
                    ['공급가 (부가세포함)', `-${fw(parseFloat(supplyPrice) || 0)}`, true, false],
                    ['· 공급가액 / 공급부가세', `${fw(r.supplyAmount)} / ${fw(r.supplyVat)}`, false, false],
                    ['· 판매부가세', fw(r.salesVat), false, false],
                    ['부가세 납부액', `-${fw(r.vatPayment)}`, true, false],
                  ] : [
                    ['공급가 (면세)', `-${fw(parseFloat(supplyPrice) || 0)}`, true, false],
                  ]),
                  ['내마진 (세전)', fw(r.netMarginPretax), false, true],
                  ['종합소득세 (실효 18.0%)', `-${fw(r.incomeTax)}`, true, false],
                  ['최종마진 (세후)', fw(r.finalMargin), false, true],
                ].map(([label, value, isNeg, isBold], i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f9fcf9' }}>
                    <td style={{ padding: '5px 12px', border: '1px solid #e0ead0', color: (label as string).startsWith('·') ? '#888' : '#111', fontWeight: (label as string).startsWith('·') ? 400 : 700 }}>
                      {label as string}
                    </td>
                    <td style={{ padding: '5px 8px', border: '1px solid #e0ead0', textAlign: 'right',
                      color: isNeg ? '#c0392b' : '#111', fontWeight: isBold ? 800 : 600 }}>
                      {value as string}
                    </td>
                  </tr>
                ))}

                {/* ── 판매수량별 마진 ── */}
                <tr>
                  <th colSpan={2} style={{ padding: '6px 12px', background: '#d4e6d4', border: '1px solid #9ec4a0', color: '#1a3d1a', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.05em' }}>
                    📦 판매수량별 마진 (세전 내마진 × 수량)
                  </th>
                </tr>
                <tr>
                  <td colSpan={2} style={{ padding: '8px', border: '1px solid #e0ead0' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4 }}>
                      {r.qtyMargins.map(({ qty, amount }) => (
                        <div key={qty} style={{ textAlign: 'center', padding: '4px 2px', background: '#f5faf5', borderRadius: 4, border: '1px solid #e0ead0' }}>
                          <div style={{ fontSize: 10, color: '#8a9e96' }}>{qty.toLocaleString()}개</div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: '#183328' }}>{fqty(amount)}</div>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </>}

              {!r && (
                <tr>
                  <td colSpan={2} style={{ padding: '24px', textAlign: 'center', border: '1px solid #e0ead0', color: '#8a9e96' }}>
                    공급가와 소비자가를 입력하면 마진이 자동 계산됩니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ═══ 판매수수료 방식 ═══ */}
      <div className="bg-white border rounded-2xl p-6 mb-6" style={st}>
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold" style={{ color: '#183328' }}>🔗 판매수수료 방식</h3>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#fff8ec', color: '#b07b1a', border: '1px solid #eadcc2' }}>브랜드사가 수수료만 입금</span>
        </div>
        <p className="text-xs mb-5" style={{ color: '#8a9e96' }}>공급가 없이 브랜드사가 결제를 받고 우리에게 판매수수료만 입금하는 방식이에요. 이 방식만 보면 공급가를 비워도 돼요.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs font-medium mb-2" style={{ color: '#183328' }}>인플루언서 수수료 계산 기준</p>
            <ToggleGroup options={['판매가의 N%', '받은 수수료의 N%']}
              value={commissionBasis === '판매가' ? '판매가의 N%' : '받은 수수료의 N%'}
              onChange={v => setCommissionBasis(v === '판매가의 N%' ? '판매가' : '받은수수료')} />
          </div>
          <div>
            <p className="text-xs font-medium mb-2" style={{ color: '#183328' }}>네이버 결제수수료 부담</p>
            <ToggleGroup options={['브랜드사 부담 (0원)', '우리가 부담']}
              value={paymentFeePayer === '브랜드사' ? '브랜드사 부담 (0원)' : '우리가 부담'}
              onChange={v => setPaymentFeePayer(v === '브랜드사 부담 (0원)' ? '브랜드사' : '우리')} />
          </div>
        </div>

        {/* 목표 수수료율 안내 */}
        {r && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 rounded-xl" style={{ background: '#f0f7f3' }}>
              <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>목표순이익 달성 필요 수수료율</p>
              <p className="text-xl font-bold" style={{ color: '#183328' }}>{fp(r.needCommissionForTarget)}</p>
              <p className="text-xs" style={{ color: '#8a9e96' }}>세후 순이익률 20% 기준</p>
            </div>
            <div className="p-3 rounded-xl" style={{ background: '#f0f7f3' }}>
              <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>공급가 방식과 동일 마진 필요율</p>
              <p className="text-xl font-bold" style={{ color: '#183328' }}>{fp(r.needCommissionForParity)}</p>
              <p className="text-xs" style={{ color: '#8a9e96' }}>공급가 방식 세후 {fw(r.finalMargin)} 기준</p>
            </div>
          </div>
        )}

        {/* 브랜드사 수수료율 직접 입력 */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1" style={{ color: '#183328' }}>
            브랜드사 판매수수료율 (비우면 필요율을 1% 단위로 올림) %
          </label>
          <input type="number" value={brandCommissionRate} onChange={e => setBrandCommissionRate(e.target.value)}
            placeholder="32" className={cls} style={st} min={0} max={100} />
        </div>

        {/* 판매수수료 방식 결과 */}
        {cr && r ? (
          <>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Stat label="순이익(세후) · 1개당" value={fw(cr.netProfit)} />
              <Stat label="순이익률(판매가 대비)" value={fp(cr.netProfitRate)}
                highlight={cr.netProfitRate >= 10 ? 'green' : 'red'} />
            </div>

            <div className="mb-4">
              <Row label="공동구매 판매가" value={fw(r.groupPrice)} />
              <Row label={`판매수수료 입금액 (${brandCommissionRate}%)${taxType === '과세' ? ' 부가세포함' : ''}`} value={fw(cr.commissionGross)} />
              {taxType === '과세' && <Row label="수수료 부가세" value={`-${fw(cr.commissionVat)}`} />}
              <Row label={`인플루언서 수수료 (${commissionRate}% · ${commissionBasis === '판매가' ? '판매가' : '수수료'} 기준)`} value={`-${fw(cr.influencerFee)}`} />
              {paymentFeePayer === '우리' && <Row label="결제수수료 (3.5%)" value={`-${fw(cr.paymentFee)}`} />}
              <Row label="내마진 (세전)" value={fw(cr.netMarginPretax)} />
              <Row label="종합소득세 (실효 18.0%)" value={`-${fw(cr.incomeTax)}`} />
              <Row label="순이익 (세후)" value={fw(cr.netProfit)} />
              <Row label="공급가 방식 세후마진" value={fw(cr.supplyParityMargin)} />
              <Row label="차이 (판매수수료 − 공급가)" value={(cr.diff >= 0 ? '+' : '') + fw(cr.diff)} />
            </div>

            {/* 판매수량별 순이익 */}
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <p className="text-xs font-bold tracking-wide uppercase" style={{ color: '#8a9e96' }}>판매수량별 순이익</p>
                <p className="text-xs" style={{ color: '#8a9e96' }}>세후 × 수량</p>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {cr.qtyProfits.map(({ qty, amount }) => (
                  <div key={qty} className="text-center p-2 rounded-lg" style={{ background: '#f9f7f0' }}>
                    <p className="text-xs" style={{ color: '#8a9e96' }}>{qty.toLocaleString()}개</p>
                    <p className="text-sm font-bold" style={{ color: '#183328' }}>{fqty(amount)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 수수료율별 순이익 */}
            <div>
              <p className="text-xs font-bold tracking-wide uppercase mb-2" style={{ color: '#8a9e96' }}>수수료율별 순이익</p>
              <div className="space-y-1">
                {cr.rateTable.map(({ rate, profit, profitRate, diff }) => (
                  <div key={rate} className="flex justify-between items-center py-1.5 border-b" style={{ borderColor: '#f9f7f0' }}>
                    <span className="text-sm font-medium" style={{ color: '#183328' }}>{rate}%</span>
                    <div className="text-right">
                      <span className="text-sm font-bold" style={{ color: signColor(profit) }}>{fw(profit)}</span>
                      <span className="text-xs ml-2" style={{ color: '#8a9e96' }}>· {fp(profitRate)}</span>
                      <span className="text-xs ml-1" style={{ color: signColor(diff) }}>
                        ({diff >= 0 ? '+' : ''}{diff.toLocaleString()})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {taxType === '과세' && (
                <p className="text-xs mt-3" style={{ color: '#aaa' }}>
                  결제수수료는 위에서 고른 부담 주체대로 반영돼요(우리 부담이면 공통 가정값의 결제수수료율 적용). 받은 판매수수료(부가세 포함)에서 부가세·인플루언서 수수료·종합소득세를 뺀 값이 순이익이에요.
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-6" style={{ color: '#8a9e96' }}>
            {r ? '브랜드사 판매수수료율을 입력하세요.' : '먼저 공급가 방식에서 공동구매가를 계산해 주세요.'}
          </div>
        )}
      </div>

      {/* ═══ 저장 ═══ */}
      <div className="bg-white border rounded-2xl p-6 mb-8" style={st}>
        <p className="text-xs font-bold tracking-wide uppercase mb-3" style={{ color: '#8a9e96' }}>소싱 로그 저장</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: '#183328' }}>소싱 상태</label>
            <select value={savingStatus} onChange={e => setSavingStatus(e.target.value as SourcingStatus)} className={cls} style={st}>
              {SOURCING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1" style={{ color: '#183328' }}>메모</label>
            <input value={memo} onChange={e => setMemo(e.target.value)} placeholder="담당자, 특이사항, 협의 내용..." className={cls} style={st} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <button onClick={handleSave} disabled={saving}
            className="font-medium px-5 py-2.5 rounded-lg text-sm text-white disabled:opacity-50"
            style={{ background: '#24493a' }}>
            {saving ? '저장 중...' : '이 상품 저장'}
          </button>
          <button onClick={handleCopy} className="font-medium px-5 py-2.5 rounded-lg text-sm border" style={{ borderColor: '#eadcc2', color: '#4d5f55' }}>
            결과 복사
          </button>
          <button onClick={handleReset} className="font-medium px-5 py-2.5 rounded-lg text-sm border" style={{ borderColor: '#eadcc2', color: '#8a9e96' }}>
            초기화
          </button>
          {saveMsg && <p className="text-sm" style={{ color: saveMsg.startsWith('오류') ? '#c0392b' : '#1a6b3a' }}>{saveMsg}</p>}
        </div>
      </div>

      {/* ═══ 소싱 로그 목록 ═══ */}
      <div className="bg-white border rounded-2xl overflow-hidden" style={st}>
        <div className="px-6 py-4 border-b" style={{ borderColor: '#eadcc2' }}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
            <h2 className="font-bold" style={{ color: '#183328' }}>소싱 로그 ({filteredLogs.length}개)</h2>
            <div className="flex gap-2 flex-wrap">
              {(['all', ...SOURCING_STATUSES] as const).map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
                  style={filterStatus === s ? { background: '#183328', color: 'white' } : { background: '#f9f7f0', color: '#4d5f55' }}>
                  {s === 'all' ? '전체' : s}
                </button>
              ))}
            </div>
          </div>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="상품명 또는 메모 검색..." className={cls} style={st} />
        </div>

        {logsLoading ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>불러오는 중...</div>
        ) : filteredLogs.length === 0 ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>저장된 소싱 로그가 없습니다.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ fontSize: '12px' }}>
              {/* 엑셀 스타일 헤더 */}
              <thead>
                <tr style={{ background: '#d4e6d4', borderBottom: '2px solid #9ec4a0' }}>
                  {[
                    { label: 'No', w: 36 },
                    { label: '상품명', w: 180 },
                    { label: '구분', w: 48 },
                    { label: '공급가', w: 90 },
                    { label: '소비자가', w: 90 },
                    { label: '공동구매가', w: 90 },
                    { label: '마진율', w: 70 },
                    { label: '최종마진', w: 90 },
                    { label: '공급가상한', w: 90 },
                    { label: '마진판정', w: 72 },
                    { label: '소싱판정', w: 110 },
                    { label: '상태', w: 90 },
                    { label: '메모', w: 160 },
                    { label: '저장일', w: 100 },
                    { label: '', w: 120 },
                  ].map(({ label, w }, i) => (
                    <th key={i}
                      className="font-semibold text-left whitespace-nowrap"
                      style={{
                        padding: '6px 8px', minWidth: w,
                        color: '#1a3d1a',
                        border: '1px solid #9ec4a0',
                        position: 'sticky', top: 0, zIndex: 1,
                        background: '#d4e6d4',
                      }}>
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, idx) => {
                  const isOver = (log.supply_price ?? 0) > (log.max_supply_margin ?? Infinity)
                  const rowBg = idx % 2 === 0 ? '#ffffff' : '#f5faf5'
                  const cellSt = { padding: '5px 8px', border: '1px solid #e0ead0', background: rowBg }
                  return (
                    <tr key={log.id}
                      className="hover:outline hover:outline-2 hover:outline-blue-300 hover:outline-offset-[-2px]"
                      style={{ cursor: 'default' }}>
                      {/* No */}
                      <td style={{ ...cellSt, color: '#aaa', textAlign: 'center' }}>{idx + 1}</td>
                      {/* 상품명 */}
                      <td style={{ ...cellSt, color: '#183328', fontWeight: 500, maxWidth: 180 }}>
                        <span className="block truncate" style={{ maxWidth: 170 }}>{log.name}</span>
                      </td>
                      {/* 구분 */}
                      <td style={{ ...cellSt, textAlign: 'center' }}>
                        <span style={{
                          padding: '1px 6px', borderRadius: 4,
                          background: log.tax_type === '과세' ? '#fff8ec' : '#e8f4fb',
                          color: '#555', border: '1px solid #ddd', fontSize: 11,
                        }}>{log.tax_type}</span>
                      </td>
                      {/* 공급가 */}
                      <td style={{ ...cellSt, textAlign: 'right', color: '#333' }}>
                        {log.supply_price ? log.supply_price.toLocaleString() : '-'}
                      </td>
                      {/* 소비자가 */}
                      <td style={{ ...cellSt, textAlign: 'right', color: '#333' }}>
                        {log.retail_price ? log.retail_price.toLocaleString() : '-'}
                      </td>
                      {/* 공동구매가 */}
                      <td style={{ ...cellSt, textAlign: 'right', fontWeight: 600, color: '#183328' }}>
                        {log.group_price ? log.group_price.toLocaleString() : '-'}
                      </td>
                      {/* 마진율 */}
                      <td style={{ ...cellSt, textAlign: 'right', fontWeight: 600,
                        color: (log.margin_rate ?? 0) >= 10 ? '#1a6b3a' : '#c0392b' }}>
                        {log.margin_rate != null ? log.margin_rate.toFixed(1) + '%' : '-'}
                      </td>
                      {/* 최종마진 */}
                      <td style={{ ...cellSt, textAlign: 'right', color: '#183328' }}>
                        {log.final_margin != null ? log.final_margin.toLocaleString() : '-'}
                      </td>
                      {/* 공급가 상한 */}
                      <td style={{ ...cellSt, textAlign: 'right', color: isOver ? '#c0392b' : '#1a6b3a', fontWeight: isOver ? 600 : 400 }}>
                        {log.max_supply_margin != null ? log.max_supply_margin.toLocaleString() : '-'}
                      </td>
                      {/* 마진판정 */}
                      <td style={{ ...cellSt, textAlign: 'center' }}>
                        <span style={{
                          padding: '1px 6px', borderRadius: 4, fontSize: 11,
                          background: log.margin_verdict === '적합' ? '#e6f4ed' : '#fde8e8',
                          color: log.margin_verdict === '적합' ? '#1a6b3a' : '#c0392b',
                          border: `1px solid ${log.margin_verdict === '적합' ? '#a8d8b0' : '#f5b8b8'}`,
                        }}>{log.margin_verdict ?? '-'}</span>
                      </td>
                      {/* 소싱판정 */}
                      <td style={{ ...cellSt, textAlign: 'center' }}>
                        <span style={{
                          padding: '1px 6px', borderRadius: 4, fontSize: 11,
                          background: log.sourcing_verdict === '적합' ? '#e6f4ed' : '#fde8e8',
                          color: log.sourcing_verdict === '적합' ? '#1a6b3a' : '#c0392b',
                          border: `1px solid ${log.sourcing_verdict === '적합' ? '#a8d8b0' : '#f5b8b8'}`,
                        }}>{log.sourcing_verdict ?? '-'}</span>
                      </td>
                      {/* 상태 */}
                      <td style={cellSt}>
                        <select value={log.status}
                          onChange={e => handleStatusChange(log.id, e.target.value as SourcingStatus)}
                          style={{ fontSize: 11, border: '1px solid #ccc', borderRadius: 3, padding: '1px 4px', background: 'white', width: '100%' }}>
                          {SOURCING_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      {/* 메모 */}
                      <td style={{ ...cellSt, maxWidth: 160 }}>
                        {editingMemo === log.id ? (
                          <div className="flex gap-1">
                            <input value={memoValue} onChange={e => setMemoValue(e.target.value)}
                              style={{ fontSize: 11, border: '1px solid #ccc', borderRadius: 3, padding: '1px 4px', width: '100%' }}
                              onKeyDown={e => { if (e.key === 'Enter') handleMemoSave(log.id) }} autoFocus />
                            <button onClick={() => handleMemoSave(log.id)}
                              style={{ fontSize: 10, padding: '1px 5px', background: '#183328', color: 'white', borderRadius: 3, whiteSpace: 'nowrap' }}>저장</button>
                            <button onClick={() => setEditingMemo(null)}
                              style={{ fontSize: 10, color: '#999' }}>✕</button>
                          </div>
                        ) : (
                          <span
                            className="block truncate cursor-pointer hover:underline"
                            style={{ color: log.memo ? '#333' : '#bbb', maxWidth: 150 }}
                            onClick={() => { setEditingMemo(log.id); setMemoValue(log.memo ?? '') }}>
                            {log.memo || '메모 추가...'}
                          </span>
                        )}
                      </td>
                      {/* 저장일 */}
                      <td style={{ ...cellSt, color: '#888', whiteSpace: 'nowrap' }}>
                        {fdate(log.created_at)}
                      </td>
                      {/* 액션 */}
                      <td style={{ ...cellSt, whiteSpace: 'nowrap' }}>
                        <div className="flex gap-1">
                          <button onClick={() => handleLoad(log)}
                            style={{ fontSize: 11, padding: '2px 8px', border: '1px solid #24493a', color: '#24493a', borderRadius: 3, background: 'white' }}>
                            불러오기
                          </button>
                          <button onClick={() => handleDelete(log.id, log.name)}
                            style={{ fontSize: 11, padding: '2px 8px', border: '1px solid #fca5a5', color: '#ef4444', borderRadius: 3, background: 'white' }}>
                            삭제
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
