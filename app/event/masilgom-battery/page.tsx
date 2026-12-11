import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import EventEntryForm from '@/components/EventEntryForm'
import StaticPaginatedList from '@/components/StaticPaginatedList'

export const metadata: Metadata = {
  title: '마실곰 꿀템 공구 구매 인증 이벤트 (예시) | 마실곰',
  description: '마실곰 공구 상품 구매 후 인증하면 네이버페이 3천원을 드려요! 참여 방법 미리보기.',
}

const EXAMPLE_WINNERS = [
  { number: 1,  name: '김*현', date: '2026.12.01' },
  { number: 2,  name: '이*지', date: '2026.12.03' },
  { number: 3,  name: '박*은', date: '2026.12.05' },
  { number: 4,  name: '최*수', date: '2026.12.08' },
  { number: 5,  name: '정*아', date: '2026.12.10' },
  { number: 6,  name: '강*민', date: '2026.12.12' },
  { number: 7,  name: '윤*희', date: '2026.12.15' },
  { number: 8,  name: '조*영', date: '2026.12.18' },
  { number: 9,  name: '장*나', date: '2026.12.21' },
  { number: 10, name: '임*준', date: '2026.12.24' },
]

const EXAMPLE_PARTICIPANTS = [
  { number: 1,   name: '김*현', date: '2026.12.01' },
  { number: 2,   name: '이*지', date: '2026.12.01' },
  { number: 3,   name: '박*은', date: '2026.12.02' },
  { number: 4,   name: '최*수', date: '2026.12.02' },
  { number: 5,   name: '정*아', date: '2026.12.03' },
  { number: 6,   name: '강*민', date: '2026.12.03' },
  { number: 7,   name: '윤*희', date: '2026.12.04' },
  { number: 8,   name: '조*영', date: '2026.12.04' },
  { number: 9,   name: '장*나', date: '2026.12.05' },
  { number: 10,  name: '임*준', date: '2026.12.05' },
  { number: 11,  name: '오*현', date: '2026.12.06' },
  { number: 12,  name: '한*서', date: '2026.12.06' },
  { number: 13,  name: '신*우', date: '2026.12.07' },
  { number: 14,  name: '남*진', date: '2026.12.07' },
  { number: 15,  name: '고*연', date: '2026.12.08' },
  { number: 16,  name: '서*빈', date: '2026.12.08' },
  { number: 17,  name: '노*찬', date: '2026.12.09' },
  { number: 18,  name: '하*은', date: '2026.12.09' },
  { number: 19,  name: '유*진', date: '2026.12.10' },
  { number: 20,  name: '차*원', date: '2026.12.10' },
  { number: 21,  name: '전*혜', date: '2026.12.11' },
  { number: 22,  name: '양*선', date: '2026.12.11' },
  { number: 23,  name: '황*미', date: '2026.12.12' },
  { number: 24,  name: '송*경', date: '2026.12.12' },
  { number: 25,  name: '류*주', date: '2026.12.13' },
  { number: 26,  name: '안*태', date: '2026.12.13' },
  { number: 27,  name: '홍*훈', date: '2026.12.14' },
  { number: 28,  name: '권*기', date: '2026.12.14' },
  { number: 29,  name: '나*범', date: '2026.12.15' },
  { number: 30,  name: '성*환', date: '2026.12.15' },
  { number: 31,  name: '문*도', date: '2026.12.16' },
  { number: 32,  name: '배*석', date: '2026.12.16' },
  { number: 33,  name: '구*형', date: '2026.12.17' },
  { number: 34,  name: '허*익', date: '2026.12.17' },
  { number: 35,  name: '엄*린', date: '2026.12.18' },
  { number: 36,  name: '원*솔', date: '2026.12.18' },
  { number: 37,  name: '채*현', date: '2026.12.19' },
  { number: 38,  name: '천*아', date: '2026.12.19' },
  { number: 39,  name: '방*수', date: '2026.12.20' },
  { number: 40,  name: '공*영', date: '2026.12.20' },
  { number: 41,  name: '변*민', date: '2026.12.21' },
  { number: 42,  name: '주*희', date: '2026.12.21' },
  { number: 43,  name: '도*나', date: '2026.12.22' },
  { number: 44,  name: '지*준', date: '2026.12.22' },
  { number: 45,  name: '여*우', date: '2026.12.23' },
  { number: 46,  name: '김*서', date: '2026.12.23' },
  { number: 47,  name: '이*찬', date: '2026.12.24' },
  { number: 48,  name: '박*지', date: '2026.12.24' },
  { number: 49,  name: '최*은', date: '2026.12.25' },
  { number: 50,  name: '정*수', date: '2026.12.25' },
  { number: 51,  name: '강*아', date: '2026.12.26' },
  { number: 52,  name: '윤*민', date: '2026.12.26' },
  { number: 53,  name: '조*희', date: '2026.12.27' },
  { number: 54,  name: '장*영', date: '2026.12.27' },
  { number: 55,  name: '임*나', date: '2026.12.28' },
  { number: 56,  name: '오*준', date: '2026.12.28' },
  { number: 57,  name: '한*현', date: '2026.12.29' },
  { number: 58,  name: '신*서', date: '2026.12.29' },
  { number: 59,  name: '남*빈', date: '2026.12.30' },
  { number: 60,  name: '고*찬', date: '2026.12.30' },
  { number: 61,  name: '서*연', date: '2026.12.31' },
  { number: 62,  name: '노*선', date: '2026.12.31' },
  { number: 63,  name: '하*미', date: '2027.01.01' },
  { number: 64,  name: '유*경', date: '2027.01.01' },
  { number: 65,  name: '차*주', date: '2027.01.02' },
  { number: 66,  name: '전*태', date: '2027.01.02' },
  { number: 67,  name: '양*훈', date: '2027.01.03' },
  { number: 68,  name: '황*기', date: '2027.01.03' },
  { number: 69,  name: '송*원', date: '2027.01.04' },
  { number: 70,  name: '류*범', date: '2027.01.04' },
  { number: 71,  name: '안*환', date: '2027.01.05' },
  { number: 72,  name: '홍*도', date: '2027.01.05' },
  { number: 73,  name: '권*석', date: '2027.01.06' },
  { number: 74,  name: '나*형', date: '2027.01.06' },
  { number: 75,  name: '성*익', date: '2027.01.07' },
  { number: 76,  name: '문*린', date: '2027.01.07' },
  { number: 77,  name: '배*솔', date: '2027.01.08' },
  { number: 78,  name: '구*현', date: '2027.01.08' },
  { number: 79,  name: '허*아', date: '2027.01.09' },
  { number: 80,  name: '엄*수', date: '2027.01.09' },
  { number: 81,  name: '원*영', date: '2027.01.10' },
  { number: 82,  name: '채*민', date: '2027.01.10' },
  { number: 83,  name: '천*희', date: '2027.01.11' },
  { number: 84,  name: '방*나', date: '2027.01.11' },
  { number: 85,  name: '공*준', date: '2027.01.12' },
  { number: 86,  name: '변*현', date: '2027.01.12' },
  { number: 87,  name: '주*서', date: '2027.01.13' },
  { number: 88,  name: '도*빈', date: '2027.01.13' },
  { number: 89,  name: '지*찬', date: '2027.01.14' },
  { number: 90,  name: '여*연', date: '2027.01.14' },
  { number: 91,  name: '김*선', date: '2027.01.15' },
  { number: 92,  name: '이*미', date: '2027.01.15' },
  { number: 93,  name: '박*경', date: '2027.01.16' },
  { number: 94,  name: '최*주', date: '2027.01.16' },
  { number: 95,  name: '정*태', date: '2027.01.17' },
  { number: 96,  name: '강*훈', date: '2027.01.17' },
  { number: 97,  name: '윤*기', date: '2027.01.18' },
  { number: 98,  name: '조*원', date: '2027.01.18' },
  { number: 99,  name: '장*범', date: '2027.01.19' },
  { number: 100, name: '임*환', date: '2027.01.19' },
  { number: 101, name: '오*도', date: '2027.01.20' },
  { number: 102, name: '한*석', date: '2027.01.20' },
  { number: 103, name: '신*형', date: '2027.01.21' },
  { number: 104, name: '남*익', date: '2027.01.21' },
  { number: 105, name: '고*린', date: '2027.01.22' },
  { number: 106, name: '서*솔', date: '2027.01.22' },
  { number: 107, name: '노*현', date: '2027.01.23' },
  { number: 108, name: '하*아', date: '2027.01.23' },
  { number: 109, name: '유*수', date: '2027.01.24' },
  { number: 110, name: '차*영', date: '2027.01.24' },
  { number: 111, name: '전*민', date: '2027.01.25' },
  { number: 112, name: '양*희', date: '2027.01.25' },
  { number: 113, name: '황*나', date: '2027.01.26' },
  { number: 114, name: '송*준', date: '2027.01.26' },
  { number: 115, name: '류*현', date: '2027.01.27' },
  { number: 116, name: '안*서', date: '2027.01.27' },
  { number: 117, name: '홍*빈', date: '2027.01.28' },
  { number: 118, name: '권*찬', date: '2027.01.28' },
  { number: 119, name: '나*연', date: '2027.01.29' },
  { number: 120, name: '성*선', date: '2027.01.29' },
  { number: 121, name: '문*미', date: '2027.01.30' },
  { number: 122, name: '배*경', date: '2027.01.30' },
  { number: 123, name: '구*주', date: '2027.01.31' },
  { number: 124, name: '허*태', date: '2027.01.31' },
  { number: 125, name: '엄*훈', date: '2027.02.01' },
  { number: 126, name: '원*기', date: '2027.02.01' },
  { number: 127, name: '채*원', date: '2027.02.02' },
  { number: 128, name: '천*범', date: '2027.02.02' },
  { number: 129, name: '방*환', date: '2027.02.03' },
  { number: 130, name: '공*도', date: '2027.02.03' },
  { number: 131, name: '변*석', date: '2027.02.04' },
  { number: 132, name: '주*형', date: '2027.02.04' },
  { number: 133, name: '도*익', date: '2027.02.05' },
  { number: 134, name: '지*린', date: '2027.02.05' },
  { number: 135, name: '여*솔', date: '2027.02.06' },
  { number: 136, name: '김*아', date: '2027.02.06' },
  { number: 137, name: '이*수', date: '2027.02.07' },
  { number: 138, name: '박*영', date: '2027.02.07' },
  { number: 139, name: '최*민', date: '2027.02.08' },
  { number: 140, name: '정*희', date: '2027.02.08' },
  { number: 141, name: '강*나', date: '2027.02.09' },
  { number: 142, name: '윤*준', date: '2027.02.09' },
  { number: 143, name: '조*현', date: '2027.02.10' },
  { number: 144, name: '장*서', date: '2027.02.10' },
  { number: 145, name: '임*빈', date: '2027.02.11' },
  { number: 146, name: '오*찬', date: '2027.02.11' },
  { number: 147, name: '한*연', date: '2027.02.12' },
  { number: 148, name: '신*선', date: '2027.02.12' },
  { number: 149, name: '남*미', date: '2027.02.13' },
  { number: 150, name: '고*경', date: '2027.02.13' },
  { number: 151, name: '서*주', date: '2027.02.14' },
  { number: 152, name: '노*태', date: '2027.02.14' },
  { number: 153, name: '하*훈', date: '2027.02.15' },
  { number: 154, name: '유*기', date: '2027.02.15' },
  { number: 155, name: '차*찬', date: '2027.02.16' },
  { number: 156, name: '전*범', date: '2027.02.16' },
  { number: 157, name: '양*환', date: '2027.02.17' },
  { number: 158, name: '황*도', date: '2027.02.17' },
  { number: 159, name: '송*석', date: '2027.02.18' },
  { number: 160, name: '류*형', date: '2027.02.18' },
  { number: 161, name: '안*익', date: '2027.02.19' },
  { number: 162, name: '홍*린', date: '2027.02.19' },
  { number: 163, name: '권*솔', date: '2027.02.20' },
  { number: 164, name: '나*현', date: '2027.02.20' },
  { number: 165, name: '성*아', date: '2027.02.21' },
  { number: 166, name: '문*수', date: '2027.02.21' },
  { number: 167, name: '배*영', date: '2027.02.22' },
  { number: 168, name: '구*민', date: '2027.02.22' },
  { number: 169, name: '허*희', date: '2027.02.23' },
  { number: 170, name: '엄*나', date: '2027.02.23' },
  { number: 171, name: '원*준', date: '2027.02.24' },
  { number: 172, name: '채*현', date: '2027.02.24' },
  { number: 173, name: '천*서', date: '2027.02.25' },
  { number: 174, name: '방*빈', date: '2027.02.25' },
  { number: 175, name: '공*찬', date: '2027.02.26' },
  { number: 176, name: '변*연', date: '2027.02.26' },
  { number: 177, name: '주*선', date: '2027.02.27' },
  { number: 178, name: '도*미', date: '2027.02.27' },
  { number: 179, name: '지*경', date: '2027.02.28' },
  { number: 180, name: '여*주', date: '2027.02.28' },
  { number: 181, name: '김*태', date: '2027.03.01' },
  { number: 182, name: '이*훈', date: '2027.03.01' },
  { number: 183, name: '박*기', date: '2027.03.02' },
  { number: 184, name: '최*원', date: '2027.03.02' },
  { number: 185, name: '정*범', date: '2027.03.03' },
  { number: 186, name: '강*환', date: '2027.03.03' },
  { number: 187, name: '윤*도', date: '2027.03.04' },
  { number: 188, name: '조*석', date: '2027.03.04' },
  { number: 189, name: '장*형', date: '2027.03.05' },
  { number: 190, name: '임*익', date: '2027.03.05' },
  { number: 191, name: '오*린', date: '2027.03.06' },
  { number: 192, name: '한*솔', date: '2027.03.06' },
  { number: 193, name: '신*현', date: '2027.03.07' },
  { number: 194, name: '남*아', date: '2027.03.07' },
  { number: 195, name: '고*수', date: '2027.03.08' },
  { number: 196, name: '서*영', date: '2027.03.08' },
  { number: 197, name: '노*민', date: '2027.03.09' },
  { number: 198, name: '하*희', date: '2027.03.09' },
  { number: 199, name: '유*나', date: '2027.03.10' },
  { number: 200, name: '차*준', date: '2027.03.10' },
  { number: 201, name: '전*현', date: '2027.03.11' },
  { number: 202, name: '양*서', date: '2027.03.11' },
  { number: 203, name: '황*빈', date: '2027.03.12' },
  { number: 204, name: '송*찬', date: '2027.03.12' },
  { number: 205, name: '류*연', date: '2027.03.13' },
  { number: 206, name: '안*선', date: '2027.03.13' },
  { number: 207, name: '홍*미', date: '2027.03.14' },
  { number: 208, name: '권*경', date: '2027.03.14' },
  { number: 209, name: '나*주', date: '2027.03.15' },
  { number: 210, name: '성*태', date: '2027.03.15' },
  { number: 211, name: '문*훈', date: '2027.03.16' },
  { number: 212, name: '배*기', date: '2027.03.16' },
  { number: 213, name: '구*원', date: '2027.03.17' },
  { number: 214, name: '허*범', date: '2027.03.17' },
  { number: 215, name: '엄*환', date: '2027.03.18' },
  { number: 216, name: '원*도', date: '2027.03.18' },
  { number: 217, name: '채*석', date: '2027.03.19' },
  { number: 218, name: '천*형', date: '2027.03.19' },
  { number: 219, name: '방*익', date: '2027.03.20' },
  { number: 220, name: '공*린', date: '2027.03.20' },
  { number: 221, name: '변*솔', date: '2027.03.21' },
  { number: 222, name: '주*현', date: '2027.03.21' },
  { number: 223, name: '도*아', date: '2027.03.22' },
  { number: 224, name: '지*수', date: '2027.03.22' },
  { number: 225, name: '여*영', date: '2027.03.23' },
  { number: 226, name: '김*민', date: '2027.03.23' },
  { number: 227, name: '이*희', date: '2027.03.24' },
  { number: 228, name: '박*나', date: '2027.03.24' },
  { number: 229, name: '최*준', date: '2027.03.25' },
  { number: 230, name: '정*현', date: '2027.03.25' },
  { number: 231, name: '강*서', date: '2027.03.26' },
  { number: 232, name: '윤*빈', date: '2027.03.26' },
  { number: 233, name: '조*찬', date: '2027.03.27' },
  { number: 234, name: '장*연', date: '2027.03.27' },
  { number: 235, name: '임*선', date: '2027.03.28' },
  { number: 236, name: '오*미', date: '2027.03.28' },
  { number: 237, name: '한*경', date: '2027.03.29' },
  { number: 238, name: '신*주', date: '2027.03.29' },
  { number: 239, name: '남*태', date: '2027.03.30' },
  { number: 240, name: '고*훈', date: '2027.03.30' },
  { number: 241, name: '서*기', date: '2027.04.01' },
  { number: 242, name: '노*원', date: '2027.04.01' },
  { number: 243, name: '하*범', date: '2027.04.02' },
  { number: 244, name: '유*환', date: '2027.04.02' },
  { number: 245, name: '차*도', date: '2027.04.03' },
  { number: 246, name: '전*석', date: '2027.04.03' },
  { number: 247, name: '양*형', date: '2027.04.04' },
  { number: 248, name: '황*익', date: '2027.04.04' },
  { number: 249, name: '송*린', date: '2027.04.05' },
  { number: 250, name: '류*솔', date: '2027.04.05' },
  { number: 251, name: '안*현', date: '2027.04.06' },
  { number: 252, name: '홍*아', date: '2027.04.06' },
  { number: 253, name: '권*수', date: '2027.04.07' },
  { number: 254, name: '나*영', date: '2027.04.07' },
  { number: 255, name: '성*민', date: '2027.04.08' },
  { number: 256, name: '문*희', date: '2027.04.08' },
  { number: 257, name: '배*나', date: '2027.04.09' },
  { number: 258, name: '구*준', date: '2027.04.09' },
  { number: 259, name: '허*현', date: '2027.04.10' },
  { number: 260, name: '엄*서', date: '2027.04.10' },
  { number: 261, name: '원*빈', date: '2027.04.11' },
  { number: 262, name: '채*찬', date: '2027.04.11' },
  { number: 263, name: '천*연', date: '2027.04.12' },
  { number: 264, name: '방*선', date: '2027.04.12' },
  { number: 265, name: '공*미', date: '2027.04.13' },
  { number: 266, name: '변*경', date: '2027.04.13' },
  { number: 267, name: '주*주', date: '2027.04.14' },
  { number: 268, name: '도*태', date: '2027.04.14' },
  { number: 269, name: '지*훈', date: '2027.04.15' },
  { number: 270, name: '여*기', date: '2027.04.15' },
  { number: 271, name: '김*원', date: '2027.04.16' },
  { number: 272, name: '이*범', date: '2027.04.16' },
  { number: 273, name: '박*환', date: '2027.04.17' },
  { number: 274, name: '최*도', date: '2027.04.17' },
  { number: 275, name: '정*석', date: '2027.04.18' },
  { number: 276, name: '강*형', date: '2027.04.18' },
  { number: 277, name: '윤*익', date: '2027.04.19' },
  { number: 278, name: '조*린', date: '2027.04.19' },
  { number: 279, name: '장*솔', date: '2027.04.20' },
  { number: 280, name: '임*현', date: '2027.04.20' },
  { number: 281, name: '오*아', date: '2027.04.21' },
  { number: 282, name: '한*수', date: '2027.04.21' },
  { number: 283, name: '신*영', date: '2027.04.22' },
  { number: 284, name: '남*민', date: '2027.04.22' },
  { number: 285, name: '고*희', date: '2027.04.23' },
  { number: 286, name: '서*나', date: '2027.04.23' },
  { number: 287, name: '노*준', date: '2027.04.24' },
  { number: 288, name: '하*현', date: '2027.04.24' },
  { number: 289, name: '유*서', date: '2027.04.25' },
  { number: 290, name: '차*빈', date: '2027.04.25' },
  { number: 291, name: '전*찬', date: '2027.04.26' },
  { number: 292, name: '양*연', date: '2027.04.26' },
  { number: 293, name: '황*선', date: '2027.04.27' },
  { number: 294, name: '송*미', date: '2027.04.27' },
  { number: 295, name: '류*경', date: '2027.04.28' },
  { number: 296, name: '안*주', date: '2027.04.28' },
  { number: 297, name: '홍*태', date: '2027.04.29' },
  { number: 298, name: '권*훈', date: '2027.04.29' },
  { number: 299, name: '나*기', date: '2027.04.30' },
  { number: 300, name: '성*원', date: '2027.04.30' },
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
        <div className="hidden lg:flex lg:flex-1 flex-col p-14 gap-5 border-r"
          style={{ background: '#f9f7f2', borderColor: '#eadcc2' }}>
          <div className="flex-1 rounded-3xl flex flex-col overflow-hidden"
            style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.07)' }}>
            <div className="flex-1 relative" style={{ minHeight: 280 }}>
              <Image
                src="/images/masilgom-battery.png"
                alt="마실곰 보조배터리"
                fill
                className="object-contain"
                style={{ padding: '8%' }}
                sizes="600px"
              />
            </div>
            <div className="px-6 py-4 border-t" style={{ borderColor: '#f0ebe0' }}>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-bold" style={{ color: '#8a9e96' }}>공구 예시</p>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: '#fff3cd', color: '#7d5a00', border: '1px solid #f2b866' }}>👀 미리보기</span>
              </div>
              <h1 className="text-3xl font-bold leading-snug" style={{ color: '#183328' }}>마실곰 꿀템 공구<br />구매 인증 이벤트</h1>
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

          {/* 모바일 전용: 상품 + 경품 요약 헤더 */}
          <div className="lg:hidden" style={{ background: '#f9f7f2', borderBottom: '1px solid #eadcc2' }}>
            <div className="flex items-center gap-4 p-5">
              <div className="relative flex-shrink-0 rounded-2xl overflow-hidden"
                style={{ width: 80, height: 80, background: '#fff', border: '1px solid #eadcc2' }}>
                <Image src="/images/masilgom-battery.png" alt="마실곰 보조배터리" fill className="object-contain p-1" sizes="80px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold mb-0.5" style={{ color: '#8a9e96' }}>공구 예시 👀 미리보기</p>
                <p className="text-lg font-bold" style={{ color: '#183328' }}>마실곰 꿀템 공구 구매 인증 이벤트</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="relative flex-shrink-0 rounded-lg overflow-hidden" style={{ width: 24, height: 24 }}>
                    <Image src="/images/naverpay-coupon.webp" alt="네이버페이" fill className="object-contain" sizes="24px" />
                  </div>
                  <span className="text-sm font-bold" style={{ color: '#183328' }}>네이버페이 3,000원</span>
                  <span className="text-xs" style={{ color: '#f2b866', background: '#183328', borderRadius: 20, padding: '2px 8px' }}>10명 추첨</span>
                </div>
              </div>
            </div>
          </div>

          {/* 폼 영역 */}
          <div className="flex-1 p-6 md:p-10 lg:p-14">
            <h2 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#183328' }}>지금 바로 참여하세요!</h2>
            <p className="text-sm mb-4" style={{ color: '#4d5f55' }}>구매 후 아래 양식을 작성해 주세요.</p>

            {/* 참여 방법 안내 */}
            <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid #eadcc2' }}>
              <div className="px-4 py-2.5" style={{ background: '#183328' }}>
                <p className="text-xs font-bold text-white">📋 응모 전 확인하세요</p>
              </div>
              <div className="px-4 py-4 flex flex-col gap-4" style={{ background: '#f9f7f2' }}>
                <div className="flex gap-3 items-start">
                  <span className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full h-fit mt-0.5"
                    style={{ background: '#183328', color: '#f2b866' }}>①</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold mb-0.5" style={{ color: '#183328' }}>결제 주문번호 확인</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#4d5f55' }}>
                      네이버 앱 → 하단 <strong>쇼핑</strong> → <strong>주문내역</strong> → 해당 상품 클릭<br />
                      → 상단에 표시된 <strong>주문번호</strong>를 복사해 주세요.
                    </p>
                  </div>
                  <div className="flex-shrink-0 relative rounded-lg overflow-hidden border"
                    style={{ width: 120, height: 80, minWidth: 120, borderColor: '#e0d9cc', background: '#fff' }}>
                    <Image src="/images/step1-naver-order.png" alt="네이버 주문번호 확인" fill className="object-contain" sizes="120px" />
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full h-fit mt-0.5"
                    style={{ background: '#183328', color: '#f2b866' }}>②</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold mb-0.5" style={{ color: '#183328' }}>카카오 채널 인증코드 확인</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#4d5f55' }}>
                      카카오톡 앱 → 하단 <strong>#채널탭</strong> → <strong>마실곰</strong> 검색 후 채널 추가<br />
                      → 웰컴 메시지로 발송된 <strong>인증코드</strong>를 입력해 주세요.<br />
                      <span style={{ color: '#8a9e96' }}>이미 친구이신 분: 채널 소식에서 이번 공구 코드를 확인해 주세요.</span>
                    </p>
                  </div>
                  <div className="flex-shrink-0 relative rounded-lg overflow-hidden border"
                    style={{ width: 120, height: 80, minWidth: 120, borderColor: '#e0d9cc', background: '#fff' }}>
                    <Image src="/images/step2-kakao-welcome.png" alt="카카오 웰컴 메시지 인증코드" fill className="object-contain" sizes="120px" />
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
            </div>

            {/* 참여자 명단 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단 (예시)</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {EXAMPLE_PARTICIPANTS.length}명</span>
              </div>
              <StaticPaginatedList items={EXAMPLE_PARTICIPANTS} />
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
