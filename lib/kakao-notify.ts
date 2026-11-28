// 카카오 채널 메시지 발송 (친구톡)
// 필요 환경변수:
//   KAKAO_CHANNEL_ACCESS_TOKEN  — 카카오 채널 관리자 액세스 토큰
//   KAKAO_CHANNEL_ID            — 채널 ID (예: _MxixgPX)
//   VOTE_THRESHOLD              — 알림 발송 기준 투표 수 (기본값 5000)

export const VOTE_THRESHOLD = Number(process.env.VOTE_THRESHOLD ?? 5000)

interface KakaoNotifyOptions {
  productId: string
  productName: string
  voteCount: number
}

export async function sendKakaoChannelNotify({
  productId,
  productName,
  voteCount,
}: KakaoNotifyOptions): Promise<void> {
  const accessToken = process.env.KAKAO_CHANNEL_ACCESS_TOKEN
  const channelId = process.env.KAKAO_CHANNEL_ID

  const message =
    `[마실곰 공동구매 소식]\n\n` +
    `여러분의 소싱 희망 덕분에\n` +
    `"${productName}"이(가) ${voteCount.toLocaleString()}명의 투표를 받았습니다! 🎉\n\n` +
    `마실곰이 제조사와 공동구매 소싱 및 추진을 시작합니다.\n` +
    `진행 상황은 채널을 통해 안내드릴게요.\n\n` +
    `▶ 마실곰 홈페이지에서 확인하기\n${process.env.NEXT_PUBLIC_SITE_URL ?? ''}`

  if (!accessToken || !channelId) {
    // 카카오 설정 없으면 콘솔에 출력 (관리자 수동 발송용)
    console.log('=== 카카오 채널 메시지 발송 대상 ===')
    console.log(`상품: ${productName} (${productId})`)
    console.log(`투표 수: ${voteCount}`)
    console.log(`메시지:\n${message}`)
    console.log('====================================')
    console.warn('[kakao-notify] KAKAO_CHANNEL_ACCESS_TOKEN 또는 KAKAO_CHANNEL_ID 미설정 — 콘솔 출력으로 대체됨')
    return
  }

  // 카카오 채널 메시지 API (친구톡 — 채널 추가 사용자에게 발송)
  const res = await fetch(`https://kapi.kakao.com/v1/api/talk/channels/${channelId}/message/send`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    },
    body: new URLSearchParams({
      template_object: JSON.stringify({
        object_type: 'text',
        text: message,
        link: {
          web_url: process.env.NEXT_PUBLIC_SITE_URL ?? '',
          mobile_web_url: process.env.NEXT_PUBLIC_SITE_URL ?? '',
        },
        button_title: '마실곰 홈페이지 보기',
      }),
    }),
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`카카오 채널 메시지 발송 실패: ${res.status} ${body}`)
  }
}
