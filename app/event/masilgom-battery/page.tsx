import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import EventEntryForm from '@/components/EventEntryForm'
import StaticPaginatedList from '@/components/StaticPaginatedList'

export const metadata: Metadata = {
  title: '마실곰 에코백 공구 구매 인증 이벤트 | 마실곰',
  description: '마실곰 공구 상품 구매 후 인증하면 네이버페이 3천원을 드려요!',
}

const EXAMPLE_WINNERS = [
  { number: 1,  name: '@daily_soo_life',   date: '2026.12.01' },
  { number: 2,  name: '@jiyeon.eats',      date: '2026.12.03' },
  { number: 3,  name: '@minji_foodlog',    date: '2026.12.05' },
  { number: 4,  name: '@hana_kitchen',     date: '2026.12.08' },
  { number: 5,  name: '@yoona_daily',      date: '2026.12.10' },
  { number: 6,  name: '@jiyoung_log',      date: '2026.12.12' },
  { number: 7,  name: '@sohee99',          date: '2026.12.15' },
  { number: 8,  name: '@nara_home',        date: '2026.12.18' },
  { number: 9,  name: '@hyunni_j',         date: '2026.12.21' },
  { number: 10, name: '@eunji_life',        date: '2026.12.24' },
]

const EXAMPLE_PARTICIPANTS = [
  { number: 1,   name: '@daily_soo_life',    date: '2026.12.01' },
  { number: 2,   name: '@jiyeon.eats',       date: '2026.12.01' },
  { number: 3,   name: '@minji_foodlog',     date: '2026.12.02' },
  { number: 4,   name: '@hana_kitchen',      date: '2026.12.02' },
  { number: 5,   name: '@yoona_daily',       date: '2026.12.03' },
  { number: 6,   name: '@jiyoung_log',       date: '2026.12.03' },
  { number: 7,   name: '@sohee99',           date: '2026.12.04' },
  { number: 8,   name: '@nara_home',         date: '2026.12.04' },
  { number: 9,   name: '@hyunni_j',          date: '2026.12.05' },
  { number: 10,  name: '@eunji_life',         date: '2026.12.05' },
  { number: 11,  name: '@love_minjung',      date: '2026.12.06' },
  { number: 12,  name: '@suyeon_gram',       date: '2026.12.06' },
  { number: 13,  name: '@hayeon.daily',      date: '2026.12.07' },
  { number: 14,  name: '@jungha_vlog',       date: '2026.12.07' },
  { number: 15,  name: '@bora_eats',         date: '2026.12.08' },
  { number: 16,  name: '@serin_life92',      date: '2026.12.08' },
  { number: 17,  name: '@dahye_home',        date: '2026.12.09' },
  { number: 18,  name: '@yejin.log',         date: '2026.12.09' },
  { number: 19,  name: '@somin_daily',       date: '2026.12.10' },
  { number: 20,  name: '@inae_kitchen',      date: '2026.12.10' },
  { number: 21,  name: '@jaeun_gram',        date: '2026.12.11' },
  { number: 22,  name: '@yeonsu.daily',      date: '2026.12.11' },
  { number: 23,  name: '@bokyung_log',       date: '2026.12.12' },
  { number: 24,  name: '@seoyeon99',         date: '2026.12.12' },
  { number: 25,  name: '@raon_life',         date: '2026.12.13' },
  { number: 26,  name: '@inhye_home',        date: '2026.12.13' },
  { number: 27,  name: '@dahyun.vlog',       date: '2026.12.14' },
  { number: 28,  name: '@sojin_eats',        date: '2026.12.14' },
  { number: 29,  name: '@miyeon_daily',      date: '2026.12.15' },
  { number: 30,  name: '@hyeji.log',         date: '2026.12.15' },
  { number: 31,  name: '@sunhee_gram',       date: '2026.12.16' },
  { number: 32,  name: '@jina_kitchen',      date: '2026.12.16' },
  { number: 33,  name: '@yura_life',         date: '2026.12.17' },
  { number: 34,  name: '@nayeon.daily',      date: '2026.12.17' },
  { number: 35,  name: '@jiae_home',         date: '2026.12.18' },
  { number: 36,  name: '@soyul99',           date: '2026.12.18' },
  { number: 37,  name: '@chaeyeon_log',      date: '2026.12.19' },
  { number: 38,  name: '@yeona.vlog',        date: '2026.12.19' },
  { number: 39,  name: '@bansuk_daily',      date: '2026.12.20' },
  { number: 40,  name: '@gongyeong_life',    date: '2026.12.20' },
  { number: 41,  name: '@byunmi_gram',       date: '2026.12.21' },
  { number: 42,  name: '@juhee.eats',        date: '2026.12.21' },
  { number: 43,  name: '@dona_home',         date: '2026.12.22' },
  { number: 44,  name: '@jijun_log',         date: '2026.12.22' },
  { number: 45,  name: '@yeowoo_daily',      date: '2026.12.23' },
  { number: 46,  name: '@kimseo_life',       date: '2026.12.23' },
  { number: 47,  name: '@leechan.gram',      date: '2026.12.24' },
  { number: 48,  name: '@parkjii_daily',     date: '2026.12.24' },
  { number: 49,  name: '@choieun99',         date: '2026.12.25' },
  { number: 50,  name: '@jeongsu_log',       date: '2026.12.25' },
  { number: 51,  name: '@kanga_life',        date: '2026.12.26' },
  { number: 52,  name: '@yunmin.daily',      date: '2026.12.26' },
  { number: 53,  name: '@johee_vlog',        date: '2026.12.27' },
  { number: 54,  name: '@jangYoung_log',     date: '2026.12.27' },
  { number: 55,  name: '@imna_home',         date: '2026.12.28' },
  { number: 56,  name: '@ojun_eats',         date: '2026.12.28' },
  { number: 57,  name: '@hanhyun.gram',      date: '2026.12.29' },
  { number: 58,  name: '@shinseo_daily',     date: '2026.12.29' },
  { number: 59,  name: '@nambin_life',       date: '2026.12.30' },
  { number: 60,  name: '@gochan99',          date: '2026.12.30' },
  { number: 61,  name: '@seoyeon_log',       date: '2026.12.31' },
  { number: 62,  name: '@nosun_daily',       date: '2026.12.31' },
  { number: 63,  name: '@hami.vlog',         date: '2027.01.01' },
  { number: 64,  name: '@yukyung_life',      date: '2027.01.01' },
  { number: 65,  name: '@chaju_home',        date: '2027.01.02' },
  { number: 66,  name: '@juntae_gram',       date: '2027.01.02' },
  { number: 67,  name: '@yanghun.log',       date: '2027.01.03' },
  { number: 68,  name: '@hwangki_daily',     date: '2027.01.03' },
  { number: 69,  name: '@songwon_eats',      date: '2027.01.04' },
  { number: 70,  name: '@ryubum.life',       date: '2027.01.04' },
  { number: 71,  name: '@anhwan_vlog',       date: '2027.01.05' },
  { number: 72,  name: '@hongdo_gram',       date: '2027.01.05' },
  { number: 73,  name: '@kwonsuk.daily',     date: '2027.01.06' },
  { number: 74,  name: '@nahyung_log',       date: '2027.01.06' },
  { number: 75,  name: '@sungik_life',       date: '2027.01.07' },
  { number: 76,  name: '@munrin.home',       date: '2027.01.07' },
  { number: 77,  name: '@baesol_daily',      date: '2027.01.08' },
  { number: 78,  name: '@guhyun_eats',       date: '2027.01.08' },
  { number: 79,  name: '@heoa_gram',         date: '2027.01.09' },
  { number: 80,  name: '@umsu.log',          date: '2027.01.09' },
  { number: 81,  name: '@wonjun_vlog',       date: '2027.01.10' },
  { number: 82,  name: '@chaemin_life',      date: '2027.01.10' },
  { number: 83,  name: '@chunhee.daily',     date: '2027.01.11' },
  { number: 84,  name: '@bangna_home',       date: '2027.01.11' },
  { number: 85,  name: '@gongjun_gram',      date: '2027.01.12' },
  { number: 86,  name: '@byunhyun.log',      date: '2027.01.12' },
  { number: 87,  name: '@juseo_daily',       date: '2027.01.13' },
  { number: 88,  name: '@dobin_eats',        date: '2027.01.13' },
  { number: 89,  name: '@jichan.life',       date: '2027.01.14' },
  { number: 90,  name: '@yeoyeon_vlog',      date: '2027.01.14' },
  { number: 91,  name: '@kimsun_gram',       date: '2027.01.15' },
  { number: 92,  name: '@leemi.daily',       date: '2027.01.15' },
  { number: 93,  name: '@parkkyung_log',     date: '2027.01.16' },
  { number: 94,  name: '@choiju.home',       date: '2027.01.16' },
  { number: 95,  name: '@jungtae_life',      date: '2027.01.17' },
  { number: 96,  name: '@kanghun_gram',      date: '2027.01.17' },
  { number: 97,  name: '@yunki.daily',       date: '2027.01.18' },
  { number: 98,  name: '@jowon_eats',        date: '2027.01.18' },
  { number: 99,  name: '@jangbum_log',       date: '2027.01.19' },
  { number: 100, name: '@imhwan_vlog',        date: '2027.01.19' },
  { number: 101, name: '@odo.gram',           date: '2027.01.20' },
  { number: 102, name: '@hansuk_daily',       date: '2027.01.20' },
  { number: 103, name: '@shinhyung.life',     date: '2027.01.21' },
  { number: 104, name: '@namik_home',         date: '2027.01.21' },
  { number: 105, name: '@golin_eats',         date: '2027.01.22' },
  { number: 106, name: '@seosol.log',         date: '2027.01.22' },
  { number: 107, name: '@nohyun_gram',        date: '2027.01.23' },
  { number: 108, name: '@haa_daily',          date: '2027.01.23' },
  { number: 109, name: '@yusu.vlog',          date: '2027.01.24' },
  { number: 110, name: '@chayoung_life',      date: '2027.01.24' },
  { number: 111, name: '@junmin_log',         date: '2027.01.25' },
  { number: 112, name: '@yanghee.home',       date: '2027.01.25' },
  { number: 113, name: '@hwangna_gram',       date: '2027.01.26' },
  { number: 114, name: '@songjun_daily',      date: '2027.01.26' },
  { number: 115, name: '@ryuhyun.eats',       date: '2027.01.27' },
  { number: 116, name: '@anseo_life',         date: '2027.01.27' },
  { number: 117, name: '@hongbin_log',        date: '2027.01.28' },
  { number: 118, name: '@kwonchan.gram',      date: '2027.01.28' },
  { number: 119, name: '@nayeon_vlog',        date: '2027.01.29' },
  { number: 120, name: '@sungsun_daily',      date: '2027.01.29' },
  { number: 121, name: '@munmi.home',         date: '2027.01.30' },
  { number: 122, name: '@baekyung_life',      date: '2027.01.30' },
  { number: 123, name: '@guju_log',           date: '2027.01.31' },
  { number: 124, name: '@heutae.gram',        date: '2027.01.31' },
  { number: 125, name: '@umhun_daily',        date: '2027.02.01' },
  { number: 126, name: '@wonki_eats',         date: '2027.02.01' },
  { number: 127, name: '@chaewon.vlog',       date: '2027.02.02' },
  { number: 128, name: '@chunbum_log',        date: '2027.02.02' },
  { number: 129, name: '@banghwan_life',      date: '2027.02.03' },
  { number: 130, name: '@gongdo.gram',        date: '2027.02.03' },
  { number: 131, name: '@byunsuk_daily',      date: '2027.02.04' },
  { number: 132, name: '@juhyung_home',       date: '2027.02.04' },
  { number: 133, name: '@doik.eats',          date: '2027.02.05' },
  { number: 134, name: '@jilin_log',          date: '2027.02.05' },
  { number: 135, name: '@yeosol_vlog',        date: '2027.02.06' },
  { number: 136, name: '@kima.gram',          date: '2027.02.06' },
  { number: 137, name: '@leesu_daily',        date: '2027.02.07' },
  { number: 138, name: '@parkyoung.life',     date: '2027.02.07' },
  { number: 139, name: '@choemin_home',       date: '2027.02.08' },
  { number: 140, name: '@junghee_log',        date: '2027.02.08' },
  { number: 141, name: '@kangna.eats',        date: '2027.02.09' },
  { number: 142, name: '@yunjun_gram',        date: '2027.02.09' },
  { number: 143, name: '@johyun_daily',       date: '2027.02.10' },
  { number: 144, name: '@jangseo.vlog',       date: '2027.02.10' },
  { number: 145, name: '@imbin_life',         date: '2027.02.11' },
  { number: 146, name: '@ochan_log',          date: '2027.02.11' },
  { number: 147, name: '@hanyeon.gram',       date: '2027.02.12' },
  { number: 148, name: '@shinsun_daily',      date: '2027.02.12' },
  { number: 149, name: '@nammi_home',         date: '2027.02.13' },
  { number: 150, name: '@gokyung.eats',       date: '2027.02.13' },
  { number: 151, name: '@seoju_life',         date: '2027.02.14' },
  { number: 152, name: '@notae_vlog',         date: '2027.02.14' },
  { number: 153, name: '@hahun.gram',         date: '2027.02.15' },
  { number: 154, name: '@yuki_log',           date: '2027.02.15' },
  { number: 155, name: '@chacan_daily',       date: '2027.02.16' },
  { number: 156, name: '@junbum.life',        date: '2027.02.16' },
  { number: 157, name: '@yanghwan_home',      date: '2027.02.17' },
  { number: 158, name: '@hwangdo_eats',       date: '2027.02.17' },
  { number: 159, name: '@songsuk.gram',       date: '2027.02.18' },
  { number: 160, name: '@ryuhyung_log',       date: '2027.02.18' },
  { number: 161, name: '@anik_daily',         date: '2027.02.19' },
  { number: 162, name: '@honglin.vlog',       date: '2027.02.19' },
  { number: 163, name: '@kwonsol_life',       date: '2027.02.20' },
  { number: 164, name: '@nahyun_gram',        date: '2027.02.20' },
  { number: 165, name: '@sunga.daily',        date: '2027.02.21' },
  { number: 166, name: '@munsu_log',          date: '2027.02.21' },
  { number: 167, name: '@baeyoung.home',      date: '2027.02.22' },
  { number: 168, name: '@gumin_eats',         date: '2027.02.22' },
  { number: 169, name: '@heohee_vlog',        date: '2027.02.23' },
  { number: 170, name: '@umna.gram',          date: '2027.02.23' },
  { number: 171, name: '@wonjun_daily',       date: '2027.02.24' },
  { number: 172, name: '@chaehyun_life',      date: '2027.02.24' },
  { number: 173, name: '@chunseo.log',        date: '2027.02.25' },
  { number: 174, name: '@bangbin_home',       date: '2027.02.25' },
  { number: 175, name: '@gongcan_gram',       date: '2027.02.26' },
  { number: 176, name: '@byunyeon.daily',     date: '2027.02.26' },
  { number: 177, name: '@jusun_vlog',         date: '2027.02.27' },
  { number: 178, name: '@domi_eats',          date: '2027.02.27' },
  { number: 179, name: '@jikyung.life',       date: '2027.02.28' },
  { number: 180, name: '@yeoju_log',          date: '2027.02.28' },
  { number: 181, name: '@kimtae_gram',        date: '2027.03.01' },
  { number: 182, name: '@leehun.daily',       date: '2027.03.01' },
  { number: 183, name: '@parkki_home',        date: '2027.03.02' },
  { number: 184, name: '@chowon_vlog',        date: '2027.03.02' },
  { number: 185, name: '@jungbum.eats',       date: '2027.03.03' },
  { number: 186, name: '@kanghwan_life',      date: '2027.03.03' },
  { number: 187, name: '@yundo_log',          date: '2027.03.04' },
  { number: 188, name: '@josuk.gram',         date: '2027.03.04' },
  { number: 189, name: '@janghyung_daily',    date: '2027.03.05' },
  { number: 190, name: '@imik_home',          date: '2027.03.05' },
  { number: 191, name: '@olin.vlog',          date: '2027.03.06' },
  { number: 192, name: '@hansol_eats',        date: '2027.03.06' },
  { number: 193, name: '@shinhyun.gram',      date: '2027.03.07' },
  { number: 194, name: '@nama_daily',         date: '2027.03.07' },
  { number: 195, name: '@gosu_life',          date: '2027.03.08' },
  { number: 196, name: '@seoyoung.log',       date: '2027.03.08' },
  { number: 197, name: '@nomin_home',         date: '2027.03.09' },
  { number: 198, name: '@hahee_gram',         date: '2027.03.09' },
  { number: 199, name: '@yuna.vlog',          date: '2027.03.10' },
  { number: 200, name: '@chajun_daily',       date: '2027.03.10' },
  { number: 201, name: '@junhyun_eats',       date: '2027.03.11' },
  { number: 202, name: '@yangseo.life',       date: '2027.03.11' },
  { number: 203, name: '@hwangbin_log',       date: '2027.03.12' },
  { number: 204, name: '@songcan.gram',       date: '2027.03.12' },
  { number: 205, name: '@ryuyeon_daily',      date: '2027.03.13' },
  { number: 206, name: '@ansun_home',         date: '2027.03.13' },
  { number: 207, name: '@hongmi.vlog',        date: '2027.03.14' },
  { number: 208, name: '@kwonkyung_eats',     date: '2027.03.14' },
  { number: 209, name: '@naju.life',          date: '2027.03.15' },
  { number: 210, name: '@sungtae_log',        date: '2027.03.15' },
  { number: 211, name: '@munhun_gram',        date: '2027.03.16' },
  { number: 212, name: '@baeki.daily',        date: '2027.03.16' },
  { number: 213, name: '@guwon_home',         date: '2027.03.17' },
  { number: 214, name: '@heobum.vlog',        date: '2027.03.17' },
  { number: 215, name: '@umhwan_eats',        date: '2027.03.18' },
  { number: 216, name: '@wondo_life',         date: '2027.03.18' },
  { number: 217, name: '@chaesuk.gram',       date: '2027.03.19' },
  { number: 218, name: '@chunhyung_log',      date: '2027.03.19' },
  { number: 219, name: '@bangik_daily',       date: '2027.03.20' },
  { number: 220, name: '@gonglin.home',       date: '2027.03.20' },
  { number: 221, name: '@byunsol_vlog',       date: '2027.03.21' },
  { number: 222, name: '@juhyun.eats',        date: '2027.03.21' },
  { number: 223, name: '@doa_life',           date: '2027.03.22' },
  { number: 224, name: '@jisu_gram',          date: '2027.03.22' },
  { number: 225, name: '@yeoyoung.daily',     date: '2027.03.23' },
  { number: 226, name: '@kimmin_log',         date: '2027.03.23' },
  { number: 227, name: '@leehee.home',        date: '2027.03.24' },
  { number: 228, name: '@parkna_vlog',        date: '2027.03.24' },
  { number: 229, name: '@choejun.eats',       date: '2027.03.25' },
  { number: 230, name: '@junghyun_life',      date: '2027.03.25' },
  { number: 231, name: '@kangseo_gram',       date: '2027.03.26' },
  { number: 232, name: '@yunbin.daily',       date: '2027.03.26' },
  { number: 233, name: '@jocan_log',          date: '2027.03.27' },
  { number: 234, name: '@jangyeon.home',      date: '2027.03.27' },
  { number: 235, name: '@imsun_vlog',         date: '2027.03.28' },
  { number: 236, name: '@omi_eats',           date: '2027.03.28' },
  { number: 237, name: '@hankyung.gram',      date: '2027.03.29' },
  { number: 238, name: '@shinjoo_daily',      date: '2027.03.29' },
  { number: 239, name: '@namtae_life',        date: '2027.03.30' },
  { number: 240, name: '@gohun.log',          date: '2027.03.30' },
  { number: 241, name: '@seoki_home',         date: '2027.04.01' },
  { number: 242, name: '@nowon.gram',         date: '2027.04.01' },
  { number: 243, name: '@habum_vlog',         date: '2027.04.02' },
  { number: 244, name: '@yuhwan.eats',        date: '2027.04.02' },
  { number: 245, name: '@chado_life',         date: '2027.04.03' },
  { number: 246, name: '@junsuk_log',         date: '2027.04.03' },
  { number: 247, name: '@yanghyung.daily',    date: '2027.04.04' },
  { number: 248, name: '@hwangik_gram',       date: '2027.04.04' },
  { number: 249, name: '@songlin.home',       date: '2027.04.05' },
  { number: 250, name: '@ryusol_vlog',        date: '2027.04.05' },
  { number: 251, name: '@anhyun.eats',        date: '2027.04.06' },
  { number: 252, name: '@honga_life',         date: '2027.04.06' },
  { number: 253, name: '@kwonsu_gram',        date: '2027.04.07' },
  { number: 254, name: '@nayoung.daily',      date: '2027.04.07' },
  { number: 255, name: '@sungmin_log',        date: '2027.04.08' },
  { number: 256, name: '@munhee.home',        date: '2027.04.08' },
  { number: 257, name: '@baena_vlog',         date: '2027.04.09' },
  { number: 258, name: '@gujun.eats',         date: '2027.04.09' },
  { number: 259, name: '@heohyun_life',       date: '2027.04.10' },
  { number: 260, name: '@umseo.gram',         date: '2027.04.10' },
  { number: 261, name: '@wonbin_daily',       date: '2027.04.11' },
  { number: 262, name: '@chaecan.log',        date: '2027.04.11' },
  { number: 263, name: '@chunyeon.home',      date: '2027.04.12' },
  { number: 264, name: '@bangsun_vlog',       date: '2027.04.12' },
  { number: 265, name: '@gongmi.eats',        date: '2027.04.13' },
  { number: 266, name: '@byunkyung_life',     date: '2027.04.13' },
  { number: 267, name: '@jujo_gram',          date: '2027.04.14' },
  { number: 268, name: '@dotae.daily',        date: '2027.04.14' },
  { number: 269, name: '@jihun_log',          date: '2027.04.15' },
  { number: 270, name: '@yeogi.home',         date: '2027.04.15' },
  { number: 271, name: '@kimwon_vlog',        date: '2027.04.16' },
  { number: 272, name: '@leebum.eats',        date: '2027.04.16' },
  { number: 273, name: '@parkhwan_life',      date: '2027.04.17' },
  { number: 274, name: '@choedo.gram',        date: '2027.04.17' },
  { number: 275, name: '@jungsuk.daily',      date: '2027.04.18' },
  { number: 276, name: '@kanghyung_log',      date: '2027.04.18' },
  { number: 277, name: '@yunik.home',         date: '2027.04.19' },
  { number: 278, name: '@jolin_vlog',         date: '2027.04.19' },
  { number: 279, name: '@jangsol.eats',       date: '2027.04.20' },
  { number: 280, name: '@imhyun_life',        date: '2027.04.20' },
  { number: 281, name: '@oa_gram',            date: '2027.04.21' },
  { number: 282, name: '@hansu.daily',        date: '2027.04.21' },
  { number: 283, name: '@shinyoung_log',      date: '2027.04.22' },
  { number: 284, name: '@nammin.home',        date: '2027.04.22' },
  { number: 285, name: '@gohee_vlog',         date: '2027.04.23' },
  { number: 286, name: '@seona.eats',         date: '2027.04.23' },
  { number: 287, name: '@nojun_life',         date: '2027.04.24' },
  { number: 288, name: '@hahyun.gram',        date: '2027.04.24' },
  { number: 289, name: '@yuseo_daily',        date: '2027.04.25' },
  { number: 290, name: '@chabin.log',         date: '2027.04.25' },
  { number: 291, name: '@juncan_home',        date: '2027.04.26' },
  { number: 292, name: '@yangyeon.vlog',      date: '2027.04.26' },
  { number: 293, name: '@hwangsun_eats',      date: '2027.04.27' },
  { number: 294, name: '@songmi.life',        date: '2027.04.27' },
  { number: 295, name: '@ryukyung_gram',      date: '2027.04.28' },
  { number: 296, name: '@anju.daily',         date: '2027.04.28' },
  { number: 297, name: '@hongtae_log',        date: '2027.04.29' },
  { number: 298, name: '@kwonhun.home',       date: '2027.04.29' },
  { number: 299, name: '@naki_vlog',          date: '2027.04.30' },
  { number: 300, name: '@sungwon.eats',       date: '2027.04.30' },
]

export default function MasilgomBatteryEventPage() {
  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* 상단 네비 */}
      <div style={{ background: '#183328' }} className="py-3 flex-shrink-0">
        <div className="px-4 md:px-10 flex items-center gap-3">
          <Link href="/event" className="text-sm font-bold hover:underline" style={{ color: '#8aad9d' }}>&#8592; 이벤트 목록</Link>
          <span style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-sm font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
        </div>
      </div>

      {/* 2분할 — 모바일: 세로 / 데스크톱: 가로 */}
      <div className="flex flex-col lg:flex-row flex-1">

        {/* ── 왼쪽: 상품 + 경품 (데스크톱) ── */}
        <div className="hidden lg:flex lg:w-[520px] flex-col p-10 gap-5 border-r sticky top-0 self-start"
          style={{ background: '#f9f7f2', borderColor: '#eadcc2' }}>
          <div className="rounded-3xl flex flex-col overflow-hidden"
            style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.07)' }}>
            <div className="relative" style={{ height: 400 }}>
              <Image
                src="/images/masilgom-ecobag.webp"
                alt="마실곰 에코백"
                fill
                className="object-contain"
                style={{ padding: '4%' }}
                sizes="400px"
              />
            </div>
            <div className="px-6 py-4 border-t" style={{ borderColor: '#f0ebe0' }}>
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <h1 className="text-3xl font-bold leading-snug" style={{ color: '#183328' }}>마실곰 에코백<br />구매 인증 이벤트</h1>
            </div>
          </div>
          <div className="flex-shrink-0 rounded-3xl p-5 flex items-center gap-4"
            style={{ background: '#183328', boxShadow: '0 4px 24px rgba(24,51,40,0.2)' }}>
            <div className="relative flex-shrink-0 rounded-2xl overflow-hidden"
              style={{ width: 80, height: 80, background: '#fff' }}>
              <Image
                src="/images/naverpay-coupon.webp"
                alt="네이버페이 포인트 쿠폰"
                fill
                className="object-contain"
                sizes="80px"
              />
            </div>
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#8aad9d' }}>구매인증 시 추첨 지급</p>
              <p className="text-2xl font-bold text-white mb-0.5">네이버페이 3,000원</p>
              <p className="text-sm font-bold" style={{ color: '#f2b866' }}>총 10명 추첨</p>
            </div>
          </div>
          {/* 참여 현황 */}
          <div className="flex-shrink-0 rounded-2xl px-5 py-4 flex items-center gap-4"
            style={{ background: '#fff', border: '1px solid #eadcc2' }}>
            <span className="text-2xl">👥</span>
            <div>
              <p className="text-xs font-bold" style={{ color: '#8a9e96' }}>현재 참여 인원</p>
              <p className="text-xl font-bold" style={{ color: '#183328' }}>300명 참여 중</p>
            </div>
          </div>
        </div>

        {/* ── 오른쪽: 참여 폼 ── */}
        <div className="lg:flex-1 flex flex-col" style={{ background: '#fff' }}>

          {/* 모바일 전용: 상품 카드 */}
          <div className="lg:hidden" style={{ background: '#f9f7f2', borderBottom: '1px solid #eadcc2' }}>
            <div className="relative mx-auto" style={{ height: 240, background: '#fff', borderBottom: '1px solid #eadcc2' }}>
              <Image src="/images/masilgom-ecobag.webp" alt="마실곰 에코백" fill className="object-contain" style={{ padding: '5%' }} sizes="100vw" />
            </div>
            <div className="px-5 pt-4 pb-3">
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <p className="text-xl font-bold leading-snug mb-3" style={{ color: '#183328' }}>마실곰 에코백<br />구매 인증 이벤트</p>
              <div className="flex items-center gap-3 rounded-2xl p-3 mb-3" style={{ background: '#183328' }}>
                <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 48, height: 48, background: '#fff' }}>
                  <Image src="/images/naverpay-coupon.webp" alt="네이버페이" fill className="object-contain" sizes="48px" />
                </div>
                <div>
                  <p className="text-xs font-bold mb-0.5" style={{ color: '#8aad9d' }}>구매인증 시 추첨 지급</p>
                  <p className="text-base font-bold text-white">네이버페이 3,000원</p>
                  <p className="text-xs font-bold" style={{ color: '#f2b866' }}>총 10명 추첨</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pb-1">
                <span className="text-base">👥</span>
                <span className="text-sm font-bold" style={{ color: '#183328' }}>300명 참여 중</span>
              </div>
            </div>
          </div>

          {/* 폼 영역 */}
          <div className="flex-1 p-6 md:p-10 lg:p-14">
            <h2 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
            <p className="text-sm mb-4" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>

            <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid #eadcc2' }}>
              <div className="px-4 py-2.5" style={{ background: '#183328' }}>
                <p className="text-xs font-bold text-white">📋 응모 전 확인하세요</p>
              </div>
              <div className="px-4 py-4 flex flex-col gap-4" style={{ background: '#f9f7f2' }}>
                <div className="flex gap-3">
                  <span className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full h-fit mt-0.5"
                    style={{ background: '#183328', color: '#f2b866' }}>①</span>
                  <div>
                    <p className="text-sm font-bold mb-0.5" style={{ color: '#183328' }}>주문 번호 확인방법</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#4d5f55' }}>
                      네이버 앱 → <strong>Pay 버튼</strong> → <strong>결제내역</strong> → 주문 상품 누르기<br />
                      → <strong>주문번호 복사</strong> → 결제 주문번호 입력하기
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <EventEntryForm productName="마실곰 배터리" />

            {/* 당첨자 명단 */}
            <div className="mt-10 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-bold" style={{ color: '#183328' }}>🏆 예시 당첨자 명단</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {EXAMPLE_WINNERS.length}명</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#fff0d6', color: '#c47f00' }}>예시</span>
              </div>
              <div className="flex flex-col gap-2">
                {EXAMPLE_WINNERS.map(w => (
                  <div key={w.number} className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{ background: '#fffdf6', border: '1px solid #f2b866' }}>
                    <span className="text-xs font-bold w-5 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{w.number}</span>
                    <span className="text-sm font-bold" style={{ color: '#183328' }}>{w.name}</span>
                    <span className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{ background: '#183328', color: '#f2b866' }}>🎫 쿠폰 당첨</span>
                      <span className="text-xs" style={{ color: '#b2bdb8' }}>{w.date}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs mt-2 text-center" style={{ color: '#b2bdb8' }}>※ 위 명단은 예시입니다. 실제 당첨자는 이벤트 종료 후 공개됩니다.</p>
            </div>

            {/* 참여자 명단 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단 (예시)</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {EXAMPLE_PARTICIPANTS.length}명</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#fff0d6', color: '#c47f00' }}>예시</span>
              </div>
              <StaticPaginatedList items={EXAMPLE_PARTICIPANTS} />
              <p className="text-xs mt-2 text-center" style={{ color: '#b2bdb8' }}>※ 위 명단은 예시입니다.</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
