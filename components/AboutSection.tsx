import Image from 'next/image'

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container-main max-w-3xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden">
            <Image src="/masilgom-logo.jpg" alt="마실곰" fill sizes="64px" className="object-cover" />
          </div>
        </div>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#e8a33d'}}>ABOUT MASILGOM</p>
        <h2 className="text-3xl mb-6" style={{color:'#183328'}}>마실곰 소개</h2>
        <blockquote
          className="text-base md:text-lg leading-loose px-4 md:px-8"
          style={{color:'#4d5f55', borderLeft:'3px solid #f2b866'}}
        >
          <p className="text-left">
            공동구매는 믿고 소개할 수 있어야 시작됩니다. 마실곰은 취급 상품과 가격을 한곳에 정리해,
            인플루언서가 직접 확인하고 고를 수 있도록 이 홈페이지를 운영합니다.
          </p>
        </blockquote>
      </div>
    </section>
  )
}
