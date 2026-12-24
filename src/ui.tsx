import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8'
export const num = (n: number) => String(n).padStart(2, '0')

/** Runs `update` on scroll and resize, at most once per frame. */
export function useOnScroll(update: () => void) {
  const latest = useRef(update)
  latest.current = update
  useEffect(() => {
    let frame = 0
    const run = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => latest.current())
    }
    latest.current()
    addEventListener('scroll', run, { passive: true })
    addEventListener('resize', run)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', run)
      removeEventListener('resize', run)
    }
  }, [])
}

/** A heading with a dimension line showing its real width in pixels. */
export function Measured({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current!
    const ro = new ResizeObserver(() => setWidth(Math.round(el.offsetWidth)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} className="w-fit">
      {children}
      <div aria-hidden="true" className="label mt-3 flex h-3 items-center border-x border-wire text-wire">
        <span className="h-px flex-1 bg-line" />
        <span className="px-2">W {width}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  )
}

export function SheetHeading({ n, title }: { n: number; title: string }) {
  return (
    <>
      <div aria-hidden="true" className="label flex items-center gap-3">
        <span>
          <span className="text-hot">{num(n)}</span> <span className="text-soft">/</span> <span className="text-wire">{title}</span>
        </span>
        <span className="h-px flex-1 bg-line" />
        <span className="text-soft">Sheet {num(n)}</span>
      </div>
      <div className="mt-4">
        <Measured>
          <h2 className="font-display text-5xl font-semibold tracking-tight">{title}</h2>
        </Measured>
      </div>
    </>
  )
}

const icons = {
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  github: 'M9 19c-4 1.5-4-2-6-2m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22',
  linkedin: 'M4 9v11M4 4.5v.01M9 20V9m0 5a4 4 0 0 1 8-1v7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 21h16',
  send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  play: 'M7 4v16l13-8z',
  pause: 'M8 4v16M16 4v16',
  next: 'M5 4v16l11-8zM20 4v16',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  grid: 'M4 4h16v16H4zM4 12h16M12 4v16',
}
export function Icon({ name, className = 'size-4' }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}
