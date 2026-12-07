import type { ReactNode } from 'react'
export default function PageHead({ kick, title, sub, img }: { kick: string; title: string; sub?: ReactNode; img: string }) {
  return (
    <section className="relative overflow-hidden bg-butter px-[5vw] pb-16 pt-36">
      <img loading="lazy" decoding="async" src={img} alt="" className="absolute inset-y-0 end-0 hidden h-full w-[38%] object-cover lg:block" style={{ clipPath: 'ellipse(80% 100% at 100% 50%)' }} />
      <div className="relative max-w-3xl">
        <span className="kick">{kick}</span>
        <h1 className="h2 mt-4 !text-[clamp(2.8rem,7vw,6rem)]" data-split><span className="block">{title}</span></h1>
        {sub && <p className="mt-4 max-w-xl text-lg">{sub}</p>}
      </div>
    </section>
  )
}
