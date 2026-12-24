import { useLayoutEffect, useRef, useState } from 'react'
import { profile, projects } from './content'
import { Icon, Measured, num } from './ui'

type Wire = { d: string; x: number; y: number }
const shown = projects.slice(0, 5)
// Projects alternate sides: 1, 3, 5 on the left and 2, 4 on the right.
const spots = [
  'lg:col-start-1 lg:row-start-1',
  'lg:col-start-3 lg:row-start-1',
  'lg:col-start-1 lg:row-start-2',
  'lg:col-start-3 lg:row-start-2',
  'lg:col-start-1 lg:row-start-3',
]

export function Hero({ onOpen }: { onOpen: (id: string) => void }) {
  const board = useRef<HTMLDivElement>(null)
  const [wires, setWires] = useState<Wire[]>([])
  const [hovered, setHovered] = useState(-1)

  // Measure the cards so each wire meets its card and the name plate.
  useLayoutEffect(() => {
    const el = board.current!
    const draw = () => {
      const base = el.getBoundingClientRect()
      const plate = el.querySelector('[data-plate]')!.getBoundingClientRect()
      setWires(
        [...el.querySelectorAll('[data-card]')].map((card, i) => {
          const c = card.getBoundingClientRect()
          const left = i % 2 === 0
          const count = left ? Math.ceil(shown.length / 2) : Math.floor(shown.length / 2)
          const x1 = (left ? c.right : c.left) - base.left
          const y1 = c.top + c.height / 2 - base.top
          const x2 = (left ? plate.left : plate.right) - base.left
          const y2 = plate.top - base.top + (plate.height * (Math.floor(i / 2) + 1)) / (count + 1)
          return { d: `M${x1} ${y1}H${(x1 + x2) / 2}V${y2}H${x2}`, x: x2, y: y2 }
        }),
      )
    }
    const ro = new ResizeObserver(draw)
    ro.observe(el)
    el.querySelectorAll('[data-card],[data-plate]').forEach((n) => ro.observe(n))
    return () => ro.disconnect()
  }, [])

  return (
    <section id="home" className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[90rem] flex-col px-5 py-6 sm:px-12 xl:pr-20">
      <div aria-hidden="true" className="label flex items-center gap-3">
        <span className="text-wire">Fig. 01 / Home</span>
        <span className="h-px flex-1 bg-line" />
        <span className="text-soft">Sheet 01 / 06</span>
      </div>

      <div
        ref={board}
        className="relative my-auto grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)] lg:grid-rows-3 lg:items-center lg:gap-x-16 lg:gap-y-8 xl:gap-x-20"
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block">
          {wires.map((w, i) => {
            const color = hovered === i ? 'var(--hot)' : 'var(--wire)'
            return (
              <g key={i} stroke={color}>
                <path d={w.d} fill="none" strokeWidth={hovered === i ? 2 : 1} />
                <rect x={w.x - 3} y={w.y - 3} width="6" height="6" fill="var(--page)" />
                <circle className="signal" r="3" fill={color} stroke="none">
                  <animateMotion path={w.d} dur="4s" begin={`${-i * 0.9}s`} repeatCount="indefinite" />
                </circle>
              </g>
            )
          })}
        </svg>

        <div data-plate className="plate corners p-6 sm:col-span-2 sm:p-10 lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <span aria-hidden="true" className="label tab">00 / Origin</span>
          <Measured>
            <h1 className="font-display text-[clamp(2.75rem,13vw,5.5rem)] leading-[0.95] font-semibold tracking-tight lg:text-[clamp(3rem,6vw,5.75rem)]">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
          </Measured>
          <div className="mt-7 space-y-2 font-mono text-base uppercase sm:text-lg">
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-hot" />
              {profile.role}
            </p>
            <p>{profile.school}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-hot">View my work</a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn">
              <Icon name="download" /> Résumé
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 border-t border-line pt-3">
            {(
              [
                ['mail', 'Email', `mailto:${profile.email}`],
                ['github', 'GitHub', profile.github],
                ['linkedin', 'LinkedIn', profile.linkedin],
              ] as const
            ).map(([icon, text, href]) => (
              <li key={text}>
                <a href={href} className="label inline-flex min-h-11 items-center gap-2 hover:text-hot">
                  <Icon name={icon} className="size-4 text-wire" /> {text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {shown.map((p, i) => (
          <a
            key={p.id}
            data-card
            href="#projects"
            onClick={() => onOpen(p.id)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(-1)}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(-1)}
            className={`plate corners block p-4 hover:border-hot ${spots[i]}`}
          >
            <span className="label flex items-center justify-between text-wire">
              P-{num(i + 1)} <span aria-hidden="true" className="size-1.5 bg-line" />
            </span>
            <span className="mt-1.5 block font-display text-lg font-semibold">{p.name}</span>
            <span className="mt-0.5 block text-sm leading-snug text-balance text-soft">{p.summary}</span>
            <span className="mt-2.5 block font-mono text-xs text-wire">{p.stack.slice(0, 3).join(' / ')}</span>
          </a>
        ))}

        <div aria-hidden="true" className="label hidden w-fit space-y-2 border border-line p-4 text-soft lg:col-start-3 lg:row-start-3 lg:block">
          <p className="text-wire">Legend</p>
          <p className="flex items-center gap-3"><span className="h-px w-6 bg-wire" />Wire</p>
          <p className="flex items-center gap-3"><span className="mx-[9px] size-1.5 rounded-full bg-wire" />Signal</p>
          <p className="flex items-center gap-3"><span className="h-0.5 w-6 bg-hot" />Selected</p>
        </div>
      </div>

      <div className="label flex flex-wrap items-center justify-between gap-3 text-soft">
        <p className="normal-case"><span className="text-wire">FIG. 01</span> Select a project to open it below.</p>
        <a href="#about" className="inline-flex min-h-11 items-center hover:text-hot">See sheet 02: About ↓</a>
      </div>
    </section>
  )
}
