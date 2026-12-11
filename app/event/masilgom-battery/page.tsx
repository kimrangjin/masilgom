import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '마실곰 배터리 공구 구매인증 이벤트 | 마실곰',
  description: '마실곰 배터리 공구 구매 후 인증하면 네이버페이 3천원을 드려요!',
}

const EXAMPLE_WINNERS = [
  { number: 1,  name: '김*현', date: '2024.11.03', prize: '네이버페이 3,000원' },
  { number: 2,  name: '이*지', date: '2024.11.05', prize: '네이버페이 3,000원' },
  { number: 3,  name: '박*은', date: '2024.11.07', prize: '네이버페이 3,000원' },
  { number: 4,  name: '최*수', date: '2024.11.10', prize: '네이버페이 3,000원' },
  { number: 5,  name: '정*아', date: '2024.11.12', prize: '네이버페이 3,000원' },
  { number: 6,  name: '강*민', date: '2024.11.15', prize: '네이버페이 3,000원' },
  { number: 7,  name: '윤*희', date: '2024.11.18', prize: '네이버페이 3,000원' },
  { number: 8,  name: '조*영', date: '2024.11.21', prize: '네이버페이 3,000원' },
  { number: 9,  name: '장*나', date: '2024.11.24', prize: '네이버페이 3,000원' },
  { number: 10, name: '임*준', date: '2024.11.27', prize: '네이버페이 3,000원' },
]

const EXAMPLE_PARTICIPANTS = [
  { number: 1,   name: '김*현', date: '2024.10.01' },
  { number: 2,   name: '이*지', date: '2024.10.01' },
  { number: 3,   name: '박*은', date: '2024.10.02' },
  { number: 4,   name: '최*수', date: '2024.10.02' },
  { number: 5,   name: '정*아', date: '2024.10.03' },
  { number: 6,   name: '강*민', date: '2024.10.03' },
  { number: 7,   name: '윤*희', date: '2024.10.04' },
  { number: 8,   name: '조*영', date: '2024.10.04' },
  { number: 9,   name: '장*나', date: '2024.10.05' },
  { number: 10,  name: '임*준', date: '2024.10.05' },
  { number: 11,  name: '오*현', date: '2024.10.06' },
  { number: 12,  name: '한*서', date: '2024.10.06' },
  { number: 13,  name: '신*우', date: '2024.10.07' },
  { number: 14,  name: '남*진', date: '2024.10.07' },
  { number: 15,  name: '고*연', date: '2024.10.08' },
  { number: 16,  name: '서*빈', date: '2024.10.08' },
  { number: 17,  name: '노*찬', date: '2024.10.09' },
  { number: 18,  name: '하*은', date: '2024.10.09' },
  { number: 19,  name: '유*진', date: '2024.10.10' },
  { number: 20,  name: '차*원', date: '2024.10.10' },
  { number: 21,  name: '전*혜', date: '2024.10.11' },
  { number: 22,  name: '양*선', date: '2024.10.11' },
  { number: 23,  name: '황*미', date: '2024.10.12' },
  { number: 24,  name: '송*경', date: '2024.10.12' },
  { number: 25,  name: '류*주', date: '2024.10.13' },
  { number: 26,  name: '안*태', date: '2024.10.13' },
  { number: 27,  name: '홍*훈', date: '2024.10.14' },
  { number: 28,  name: '권*기', date: '2024.10.14' },
  { number: 29,  name: '나*범', date: '2024.10.15' },
  { number: 30,  name: '성*환', date: '2024.10.15' },
  { number: 31,  name: '문*도', date: '2024.10.16' },
  { number: 32,  name: '배*석', date: '2024.10.16' },
  { number: 33,  name: '구*형', date: '2024.10.17' },
  { number: 34,  name: '허*익', date: '2024.10.17' },
  { number: 35,  name: '엄*린', date: '2024.10.18' },
  { number: 36,  name: '원*솔', date: '2024.10.18' },
  { number: 37,  name: '채*현', date: '2024.10.19' },
  { number: 38,  name: '천*아', date: '2024.10.19' },
  { number: 39,  name: '방*수', date: '2024.10.20' },
  { number: 40,  name: '공*영', date: '2024.10.20' },
  { number: 41,  name: '변*민', date: '2024.10.21' },
  { number: 42,  name: '주*희', date: '2024.10.21' },
  { number: 43,  name: '도*나', date: '2024.10.22' },
  { number: 44,  name: '지*준', date: '2024.10.22' },
  { number: 45,  name: '여*우', date: '2024.10.23' },
  { number: 46,  name: '김*서', date: '2024.10.23' },
  { number: 47,  name: '이*찬', date: '2024.10.24' },
  { number: 48,  name: '박*지', date: '2024.10.24' },
  { number: 49,  name: '최*은', date: '2024.10.25' },
  { number: 50,  name: '정*수', date: '2024.10.25' },
  { number: 51,  name: '강*아', date: '2024.10.26' },
  { number: 52,  name: '윤*민', date: '2024.10.26' },
  { number: 53,  name: '조*희', date: '2024.10.27' },
  { number: 54,  name: '장*영', date: '2024.10.27' },
  { number: 55,  name: '임*나', date: '2024.10.28' },
  { number: 56,  name: '오*준', date: '2024.10.28' },
  { number: 57,  name: '한*현', date: '2024.10.29' },
  { number: 58,  name: '신*서', date: '2024.10.29' },
  { number: 59,  name: '남*빈', date: '2024.10.30' },
  { number: 60,  name: '고*찬', date: '2024.10.30' },
  { number: 61,  name: '서*연', date: '2024.10.31' },
  { number: 62,  name: '노*선', date: '2024.10.31' },
  { number: 63,  name: '하*미', date: '2024.11.01' },
  { number: 64,  name: '유*경', date: '2024.11.01' },
  { number: 65,  name: '차*주', date: '2024.11.02' },
  { number: 66,  name: '전*태', date: '2024.11.02' },
  { number: 67,  name: '양*훈', date: '2024.11.03' },
  { number: 68,  name: '황*기', date: '2024.11.03' },
  { number: 69,  name: '송*원', date: '2024.11.04' },
  { number: 70,  name: '류*범', date: '2024.11.04' },
  { number: 71,  name: '안*환', date: '2024.11.05' },
  { number: 72,  name: '홍*도', date: '2024.11.05' },
  { number: 73,  name: '권*석', date: '2024.11.06' },
  { number: 74,  name: '나*형', date: '2024.11.06' },
  { number: 75,  name: '성*익', date: '2024.11.07' },
  { number: 76,  name: '문*린', date: '2024.11.07' },
  { number: 77,  name: '배*솔', date: '2024.11.08' },
  { number: 78,  name: '구*현', date: '2024.11.08' },
  { number: 79,  name: '허*아', date: '2024.11.09' },
  { number: 80,  name: '엄*수', date: '2024.11.09' },
  { number: 81,  name: '원*영', date: '2024.11.10' },
  { number: 82,  name: '채*민', date: '2024.11.10' },
  { number: 83,  name: '천*희', date: '2024.11.11' },
  { number: 84,  name: '방*나', date: '2024.11.11' },
  { number: 85,  name: '공*준', date: '2024.11.12' },
  { number: 86,  name: '변*현', date: '2024.11.12' },
  { number: 87,  name: '주*서', date: '2024.11.13' },
  { number: 88,  name: '도*빈', date: '2024.11.13' },
  { number: 89,  name: '지*찬', date: '2024.11.14' },
  { number: 90,  name: '여*연', date: '2024.11.14' },
  { number: 91,  name: '김*선', date: '2024.11.15' },
  { number: 92,  name: '이*미', date: '2024.11.15' },
  { number: 93,  name: '박*경', date: '2024.11.16' },
  { number: 94,  name: '최*주', date: '2024.11.16' },
  { number: 95,  name: '정*태', date: '2024.11.17' },
  { number: 96,  name: '강*훈', date: '2024.11.17' },
  { number: 97,  name: '윤*기', date: '2024.11.18' },
  { number: 98,  name: '조*원', date: '2024.11.18' },
  { number: 99,  name: '장*범', date: '2024.11.19' },
  { number: 100, name: '임*환', date: '2024.11.19' },
  { number: 101, name: '오*도', date: '2024.11.20' },
  { number: 102, name: '한*석', date: '2024.11.20' },
  { number: 103, name: '신*형', date: '2024.11.21' },
  { number: 104, name: '남*익', date: '2024.11.21' },
  { number: 105, name: '고*린', date: '2024.11.22' },
  { number: 106, name: '서*솔', date: '2024.11.22' },
  { number: 107, name: '노*현', date: '2024.11.23' },
  { number: 108, name: '하*아', date: '2024.11.23' },
  { number: 109, name: '유*수', date: '2024.11.24' },
  { number: 110, name: '차*영', date: '2024.11.24' },
  { number: 111, name: '전*민', date: '2024.11.25' },
  { number: 112, name: '양*희', date: '2024.11.25' },
  { number: 113, name: '황*나', date: '2024.11.26' },
  { number: 114, name: '송*준', date: '2024.11.26' },
  { number: 115, name: '류*현', date: '2024.11.27' },
  { number: 116, name: '안*서', date: '2024.11.27' },
  { number: 117, name: '홍*빈', date: '2024.11.28' },
  { number: 118, name: '권*찬', date: '2024.11.28' },
  { number: 119, name: '나*연', date: '2024.11.29' },
  { number: 120, name: '성*선', date: '2024.11.29' },
  { number: 121, name: '문*미', date: '2024.11.30' },
  { number: 122, name: '배*경', date: '2024.11.30' },
  { number: 123, name: '구*주', date: '2024.12.01' },
  { number: 124, name: '허*태', date: '2024.12.01' },
  { number: 125, name: '엄*훈', date: '2024.12.02' },
  { number: 126, name: '원*기', date: '2024.12.02' },
  { number: 127, name: '채*원', date: '2024.12.03' },
  { number: 128, name: '천*범', date: '2024.12.03' },
  { number: 129, name: '방*환', date: '2024.12.04' },
  { number: 130, name: '공*도', date: '2024.12.04' },
  { number: 131, name: '변*석', date: '2024.12.05' },
  { number: 132, name: '주*형', date: '2024.12.05' },
  { number: 133, name: '도*익', date: '2024.12.06' },
  { number: 134, name: '지*린', date: '2024.12.06' },
  { number: 135, name: '여*솔', date: '2024.12.07' },
  { number: 136, name: '김*아', date: '2024.12.07' },
  { number: 137, name: '이*수', date: '2024.12.08' },
  { number: 138, name: '박*영', date: '2024.12.08' },
  { number: 139, name: '최*민', date: '2024.12.09' },
  { number: 140, name: '정*희', date: '2024.12.09' },
  { number: 141, name: '강*나', date: '2024.12.10' },
  { number: 142, name: '윤*준', date: '2024.12.10' },
  { number: 143, name: '조*현', date: '2024.12.11' },
  { number: 144, name: '장*서', date: '2024.12.11' },
  { number: 145, name: '임*빈', date: '2024.12.12' },
  { number: 146, name: '오*찬', date: '2024.12.12' },
  { number: 147, name: '한*연', date: '2024.12.13' },
  { number: 148, name: '신*선', date: '2024.12.13' },
  { number: 149, name: '남*미', date: '2024.12.14' },
  { number: 150, name: '고*경', date: '2024.12.14' },
  { number: 151, name: '서*주', date: '2024.12.15' },
  { number: 152, name: '노*태', date: '2024.12.15' },
  { number: 153, name: '하*훈', date: '2024.12.16' },
  { number: 154, name: '유*기', date: '2024.12.16' },
  { number: 155, name: '차*원', date: '2024.12.17' },
  { number: 156, name: '전*범', date: '2024.12.17' },
  { number: 157, name: '양*환', date: '2024.12.18' },
  { number: 158, name: '황*도', date: '2024.12.18' },
  { number: 159, name: '송*석', date: '2024.12.19' },
  { number: 160, name: '류*형', date: '2024.12.19' },
  { number: 161, name: '안*익', date: '2024.12.20' },
  { number: 162, name: '홍*린', date: '2024.12.20' },
  { number: 163, name: '권*솔', date: '2024.12.21' },
  { number: 164, name: '나*현', date: '2024.12.21' },
  { number: 165, name: '성*아', date: '2024.12.22' },
  { number: 166, name: '문*수', date: '2024.12.22' },
  { number: 167, name: '배*영', date: '2024.12.23' },
  { number: 168, name: '구*민', date: '2024.12.23' },
  { number: 169, name: '허*희', date: '2024.12.24' },
  { number: 170, name: '엄*나', date: '2024.12.24' },
  { number: 171, name: '원*준', date: '2024.12.25' },
  { number: 172, name: '채*현', date: '2024.12.25' },
  { number: 173, name: '천*서', date: '2024.12.26' },
  { number: 174, name: '방*빈', date: '2024.12.26' },
  { number: 175, name: '공*찬', date: '2024.12.27' },
  { number: 176, name: '변*연', date: '2024.12.27' },
  { number: 177, name: '주*선', date: '2024.12.28' },
  { number: 178, name: '도*미', date: '2024.12.28' },
  { number: 179, name: '지*경', date: '2024.12.29' },
  { number: 180, name: '여*주', date: '2024.12.29' },
  { number: 181, name: '김*태', date: '2024.12.30' },
  { number: 182, name: '이*훈', date: '2024.12.30' },
  { number: 183, name: '박*기', date: '2024.12.31' },
  { number: 184, name: '최*원', date: '2024.12.31' },
  { number: 185, name: '정*범', date: '2025.01.01' },
  { number: 186, name: '강*환', date: '2025.01.01' },
  { number: 187, name: '윤*도', date: '2025.01.02' },
  { number: 188, name: '조*석', date: '2025.01.02' },
  { number: 189, name: '장*형', date: '2025.01.03' },
  { number: 190, name: '임*익', date: '2025.01.03' },
  { number: 191, name: '오*린', date: '2025.01.04' },
  { number: 192, name: '한*솔', date: '2025.01.04' },
  { number: 193, name: '신*현', date: '2025.01.05' },
  { number: 194, name: '남*아', date: '2025.01.05' },
  { number: 195, name: '고*수', date: '2025.01.06' },
  { number: 196, name: '서*영', date: '2025.01.06' },
  { number: 197, name: '노*민', date: '2025.01.07' },
  { number: 198, name: '하*희', date: '2025.01.07' },
  { number: 199, name: '유*나', date: '2025.01.08' },
  { number: 200, name: '차*준', date: '2025.01.08' },
  { number: 201, name: '전*현', date: '2025.01.09' },
  { number: 202, name: '양*서', date: '2025.01.09' },
  { number: 203, name: '황*빈', date: '2025.01.10' },
  { number: 204, name: '송*찬', date: '2025.01.10' },
  { number: 205, name: '류*연', date: '2025.01.11' },
  { number: 206, name: '안*선', date: '2025.01.11' },
  { number: 207, name: '홍*미', date: '2025.01.12' },
  { number: 208, name: '권*경', date: '2025.01.12' },
  { number: 209, name: '나*주', date: '2025.01.13' },
  { number: 210, name: '성*태', date: '2025.01.13' },
  { number: 211, name: '문*훈', date: '2025.01.14' },
  { number: 212, name: '배*기', date: '2025.01.14' },
  { number: 213, name: '구*원', date: '2025.01.15' },
  { number: 214, name: '허*범', date: '2025.01.15' },
  { number: 215, name: '엄*환', date: '2025.01.16' },
  { number: 216, name: '원*도', date: '2025.01.16' },
  { number: 217, name: '채*석', date: '2025.01.17' },
  { number: 218, name: '천*형', date: '2025.01.17' },
  { number: 219, name: '방*익', date: '2025.01.18' },
  { number: 220, name: '공*린', date: '2025.01.18' },
  { number: 221, name: '변*솔', date: '2025.01.19' },
  { number: 222, name: '주*현', date: '2025.01.19' },
  { number: 223, name: '도*아', date: '2025.01.20' },
  { number: 224, name: '지*수', date: '2025.01.20' },
  { number: 225, name: '여*영', date: '2025.01.21' },
  { number: 226, name: '김*민', date: '2025.01.21' },
  { number: 227, name: '이*희', date: '2025.01.22' },
  { number: 228, name: '박*나', date: '2025.01.22' },
  { number: 229, name: '최*준', date: '2025.01.23' },
  { number: 230, name: '정*현', date: '2025.01.23' },
  { number: 231, name: '강*서', date: '2025.01.24' },
  { number: 232, name: '윤*빈', date: '2025.01.24' },
  { number: 233, name: '조*찬', date: '2025.01.25' },
  { number: 234, name: '장*연', date: '2025.01.25' },
  { number: 235, name: '임*선', date: '2025.01.26' },
  { number: 236, name: '오*미', date: '2025.01.26' },
  { number: 237, name: '한*경', date: '2025.01.27' },
  { number: 238, name: '신*주', date: '2025.01.27' },
  { number: 239, name: '남*태', date: '2025.01.28' },
  { number: 240, name: '고*훈', date: '2025.01.28' },
  { number: 241, name: '서*기', date: '2025.01.29' },
  { number: 242, name: '노*원', date: '2025.01.29' },
  { number: 243, name: '하*범', date: '2025.01.30' },
  { number: 244, name: '유*환', date: '2025.01.30' },
  { number: 245, name: '차*도', date: '2025.01.31' },
  { number: 246, name: '전*석', date: '2025.01.31' },
  { number: 247, name: '양*형', date: '2025.02.01' },
  { number: 248, name: '황*익', date: '2025.02.01' },
  { number: 249, name: '송*린', date: '2025.02.02' },
  { number: 250, name: '류*솔', date: '2025.02.02' },
  { number: 251, name: '안*현', date: '2025.02.03' },
  { number: 252, name: '홍*아', date: '2025.02.03' },
  { number: 253, name: '권*수', date: '2025.02.04' },
  { number: 254, name: '나*영', date: '2025.02.04' },
  { number: 255, name: '성*민', date: '2025.02.05' },
  { number: 256, name: '문*희', date: '2025.02.05' },
  { number: 257, name: '배*나', date: '2025.02.06' },
  { number: 258, name: '구*준', date: '2025.02.06' },
  { number: 259, name: '허*현', date: '2025.02.07' },
  { number: 260, name: '엄*서', date: '2025.02.07' },
  { number: 261, name: '원*빈', date: '2025.02.08' },
  { number: 262, name: '채*찬', date: '2025.02.08' },
  { number: 263, name: '천*연', date: '2025.02.09' },
  { number: 264, name: '방*선', date: '2025.02.09' },
  { number: 265, name: '공*미', date: '2025.02.10' },
  { number: 266, name: '변*경', date: '2025.02.10' },
  { number: 267, name: '주*주', date: '2025.02.11' },
  { number: 268, name: '도*태', date: '2025.02.11' },
  { number: 269, name: '지*훈', date: '2025.02.12' },
  { number: 270, name: '여*기', date: '2025.02.12' },
  { number: 271, name: '김*원', date: '2025.02.13' },
  { number: 272, name: '이*범', date: '2025.02.13' },
  { number: 273, name: '박*환', date: '2025.02.14' },
  { number: 274, name: '최*도', date: '2025.02.14' },
  { number: 275, name: '정*석', date: '2025.02.15' },
  { number: 276, name: '강*형', date: '2025.02.15' },
  { number: 277, name: '윤*익', date: '2025.02.16' },
  { number: 278, name: '조*린', date: '2025.02.16' },
  { number: 279, name: '장*솔', date: '2025.02.17' },
  { number: 280, name: '임*현', date: '2025.02.17' },
  { number: 281, name: '오*아', date: '2025.02.18' },
  { number: 282, name: '한*수', date: '2025.02.18' },
  { number: 283, name: '신*영', date: '2025.02.19' },
  { number: 284, name: '남*민', date: '2025.02.19' },
  { number: 285, name: '고*희', date: '2025.02.20' },
  { number: 286, name: '서*나', date: '2025.02.20' },
  { number: 287, name: '노*준', date: '2025.02.21' },
  { number: 288, name: '하*현', date: '2025.02.21' },
  { number: 289, name: '유*서', date: '2025.02.22' },
  { number: 290, name: '차*빈', date: '2025.02.22' },
  { number: 291, name: '전*찬', date: '2025.02.23' },
  { number: 292, name: '양*연', date: '2025.02.23' },
  { number: 293, name: '황*선', date: '2025.02.24' },
  { number: 294, name: '송*미', date: '2025.02.24' },
  { number: 295, name: '류*경', date: '2025.02.25' },
  { number: 296, name: '안*주', date: '2025.02.25' },
  { number: 297, name: '홍*태', date: '2025.02.26' },
  { number: 298, name: '권*훈', date: '2025.02.26' },
  { number: 299, name: '나*기', date: '2025.02.27' },
  { number: 300, name: '성*원', date: '2025.02.27' },
]

export default function MasilgomBatteryEventPage() {
  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* 상단 네비 */}
      <div style={{ background: '#183328' }} className="py-3 flex-shrink-0">
        <div className="px-4 md:px-10 flex items-center gap-3">
          <Link href="/event" className="text-sm font-bold hover:underline" style={{ color: '#8aad9d' }}>← 이벤트 목록</Link>
          <span style={{ color: '#4d6b5a' }}>|</span>
          <span className="text-sm font-bold" style={{ color: '#f2b866' }}>MASILGOM EVENT</span>
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#E0F4FF', color: '#0369A1' }}>진행 중</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1">

        {/* ── 왼쪽: 상품 정보 ── */}
        <div className="hidden lg:flex lg:flex-1 flex-col p-14 gap-5 border-r"
          style={{ background: '#f9f7f2', borderColor: '#eadcc2' }}>

          {/* 상품 카드 */}
          <div className="flex-1 rounded-3xl flex flex-col overflow-hidden"
            style={{ background: '#fff', border: '1.5px solid #eadcc2', boxShadow: '0 4px 24px rgba(24,51,40,0.07)' }}>
            <div className="flex-1 flex items-center justify-center" style={{ minHeight: 280 }}>
              <span style={{ fontSize: 120 }}>🔋</span>
            </div>
            <div className="px-6 py-4 border-t" style={{ borderColor: '#f0ebe0' }}>
              <p className="text-xs font-bold mb-1" style={{ color: '#8a9e96' }}>공구 상품</p>
              <h1 className="text-4xl font-bold" style={{ color: '#183328' }}>마실곰 배터리</h1>
            </div>
          </div>

          {/* 경품 카드 */}
          <div className="flex-shrink-0 rounded-3xl p-5 flex items-center gap-4"
            style={{ background: '#183328', boxShadow: '0 4px 24px rgba(24,51,40,0.2)' }}>
            <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-3xl"
              style={{ width: 80, height: 80, background: 'rgba(255,255,255,0.1)' }}>🎁</div>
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
            <span className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#fff3cd', color: '#7d5a00' }}>📌 예시</span>
          </div>
        </div>

        {/* ── 오른쪽: 참여 방법 + 당첨자 ── */}
        <div className="lg:flex-1 flex flex-col" style={{ background: '#fff' }}>

          {/* 모바일 상품 헤더 */}
          <div className="lg:hidden" style={{ background: '#f9f7f2', borderBottom: '1px solid #eadcc2' }}>
            <div className="flex items-center gap-4 p-5">
              <div className="flex-shrink-0 rounded-2xl flex items-center justify-center text-5xl"
                style={{ width: 80, height: 80, background: '#fff', border: '1px solid #eadcc2' }}>🔋</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold mb-0.5" style={{ color: '#8a9e96' }}>공구 상품</p>
                <p className="text-lg font-bold" style={{ color: '#183328' }}>마실곰 배터리</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-sm font-bold" style={{ color: '#183328' }}>네이버페이 3,000원</span>
                  <span className="text-xs" style={{ color: '#f2b866', background: '#183328', borderRadius: 20, padding: '2px 8px' }}>10명 추첨</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 md:p-10 lg:p-14 overflow-y-auto">

            {/* 예시 배너 */}
            <div className="rounded-xl px-4 py-3 mb-6 flex items-center gap-2"
              style={{ background: '#fff8e1', border: '1.5px solid #f2b866' }}>
              <span className="text-lg">📌</span>
              <p className="text-sm font-bold" style={{ color: '#7d5a00' }}>
                이 페이지는 참여 방법을 안내하는 예시 이벤트입니다.
              </p>
            </div>

            {/* 참여 방법 */}
            <h2 className="text-xl md:text-2xl font-bold mb-4" style={{ color: '#183328' }}>이벤트 참여 방법</h2>

            <div className="flex flex-col gap-4 mb-8">

              {/* STEP 1 */}
              <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid #eadcc2' }}>
                <div className="px-5 py-3 flex items-center gap-3" style={{ background: '#183328' }}>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: 'rgba(255,255,255,0.15)' }}>STEP 1</span>
                  <span className="text-sm font-bold text-white">마실곰 배터리 공구 구매 → 주문번호 확인</span>
                </div>
                <div className="px-5 py-4" style={{ background: '#f9f7f2' }}>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: '#4d5f55' }}>
                    네이버 스마트스토어에서 마실곰 배터리 공구 상품을 구매하세요.<br />
                    결제 완료 후 아래처럼 <strong style={{ color: '#183328' }}>주문번호</strong>를 확인할 수 있습니다.
                  </p>
                  {/* 주문번호 확인 캡처 이미지 영역 */}
                  <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
                    <div className="px-3 py-1.5 text-xs font-bold" style={{ background: '#eadcc2', color: '#4d5f55' }}>
                      📸 네이버페이 주문번호 확인 화면
                    </div>
                    {/* TODO: 실제 캡처 이미지로 교체 — public/images/step1-naver-order.png */}
                    <div className="flex items-center justify-center" style={{ background: '#fff', minHeight: 180 }}>
                      <div className="text-center px-6">
                        <span className="text-4xl block mb-2">🛒</span>
                        <p className="text-xs font-bold" style={{ color: '#b2bdb8' }}>네이버페이 → 주문내역 → 주문번호 확인</p>
                        <p className="text-xs mt-1" style={{ color: '#d0c8b8' }}>(캡처 이미지 준비 중)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* STEP 2 */}
              <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid #eadcc2' }}>
                <div className="px-5 py-3 flex items-center gap-3" style={{ background: '#183328' }}>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: 'rgba(255,255,255,0.15)' }}>STEP 2</span>
                  <span className="text-sm font-bold text-white">카카오 웰컴 메시지 인증코드 확인</span>
                </div>
                <div className="px-5 py-4" style={{ background: '#f9f7f2' }}>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: '#4d5f55' }}>
                    마실곰 카카오톡 채널을 처음 추가하면 웰컴 메시지로 인증코드가 발송됩니다.<br />
                    아래 화면처럼 <strong style={{ color: '#183328' }}>인증코드</strong>를 확인해 주세요.
                  </p>
                  {/* 카카오 웰컴 메시지 캡처 이미지 영역 */}
                  <div className="rounded-xl overflow-hidden mb-3" style={{ border: '1px solid #FDE047' }}>
                    <div className="px-3 py-1.5 text-xs font-bold" style={{ background: '#FEF9C3', color: '#713F12' }}>
                      📸 카카오톡 웰컴 메시지 인증코드 화면
                    </div>
                    {/* TODO: 실제 캡처 이미지로 교체 — public/images/step2-kakao-welcome.png */}
                    <div className="flex items-center justify-center" style={{ background: '#fff', minHeight: 180 }}>
                      <div className="text-center px-6">
                        <span className="text-4xl block mb-2">💬</span>
                        <p className="text-xs font-bold" style={{ color: '#b2bdb8' }}>마실곰 카카오채널 → 채널 추가 → 웰컴 메시지</p>
                        <p className="text-xs mt-1" style={{ color: '#d0c8b8' }}>(캡처 이미지 준비 중)</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: '#FEF9C3', border: '1px solid #FDE047' }}>
                    <span className="text-xl">💡</span>
                    <div>
                      <p className="text-xs font-bold mb-0.5" style={{ color: '#713F12' }}>이미 채널 친구이신 분</p>
                      <p className="text-sm font-bold" style={{ color: '#78350F' }}>마실곰 채널 소식에서 이번 공구 인증코드를 확인해 주세요!</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* STEP 3 */}
              <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid #eadcc2' }}>
                <div className="px-5 py-3 flex items-center gap-3" style={{ background: '#183328' }}>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: 'rgba(255,255,255,0.15)' }}>STEP 3</span>
                  <span className="text-sm font-bold text-white">아래 양식 제출 → 추첨 완료!</span>
                </div>
                <div className="px-5 py-4" style={{ background: '#f9f7f2' }}>
                  <p className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
                    이름, 연락처, 주문번호, 카카오 인증코드를 입력하고 제출하면 참여 완료!<br />
                    추첨 결과는 <strong style={{ color: '#183328' }}>마실곰 카카오채널</strong>로 개별 안내해 드립니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 참여하기 버튼 (실제 이벤트 연결 전 임시) */}
            <div className="rounded-2xl px-6 py-5 mb-8 text-center" style={{ background: '#f9f7f0', border: '1px dashed #c9b98a' }}>
              <p className="text-sm font-bold mb-1" style={{ color: '#8a9e96' }}>현재 이 이벤트는 예시입니다</p>
              <p className="text-xs" style={{ color: '#b2bdb8' }}>실제 공구가 시작되면 아래 버튼이 활성화됩니다.</p>
              <button disabled
                className="mt-4 w-full py-3.5 rounded-xl font-bold text-sm opacity-40 cursor-not-allowed"
                style={{ background: '#183328', color: '#f2b866' }}>
                구매인증 참여하기 (준비 중)
              </button>
            </div>

            {/* 예시 당첨자 명단 */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-bold" style={{ color: '#183328' }}>🏆 당첨자 명단</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#fff3cd', color: '#7d5a00', border: '1px solid #f2b866' }}>예시</span>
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
                        style={{ background: '#183328', color: '#f2b866', letterSpacing: '0.03em' }}>
                        🎫 쿠폰 당첨
                      </span>
                      <span className="text-xs" style={{ color: '#b2bdb8' }}>{w.date}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 예시 참여자 명단 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-base font-bold" style={{ color: '#183328' }}>참여 명단</h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#fff3cd', color: '#7d5a00', border: '1px solid #f2b866' }}>예시</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f9f7f0', color: '#8a9e96' }}>총 {EXAMPLE_PARTICIPANTS.length}명</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {EXAMPLE_PARTICIPANTS.map(p => (
                  <div key={p.number} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                    style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
                    <span className="text-xs font-bold w-6 text-center flex-shrink-0" style={{ color: '#b2bdb8' }}>{p.number}</span>
                    <span className="text-sm font-bold" style={{ color: '#183328' }}>{p.name}</span>
                    <span className="text-xs" style={{ color: '#8a9e96' }}>구매 인증 참여 완료</span>
                    <span className="ml-auto text-xs flex-shrink-0" style={{ color: '#b2bdb8' }}>{p.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
