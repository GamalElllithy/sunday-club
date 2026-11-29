export default function Marquee() {
  const w = ['GOOD FOOD', 'SLOW MORNINGS', 'PANCAKES & WAFFLES', 'FRESH BAKERY', 'SPECIALTY COFFEE']
  const row = [...w, ...w].map((x, i) => <span key={i} className="flex items-center gap-7">{x}<i className="not-italic text-zest">☀</i></span>)
  return (
    <div aria-hidden className="marq-wrap relative z-10 -mx-5 -mt-7 -rotate-[1.2deg] overflow-hidden whitespace-nowrap bg-cocoa py-4 text-butter">
      <div className="marq flex w-max gap-7 font-display text-2xl font-extrabold ltr-force">{row}{row}</div>
    </div>
  )
}
