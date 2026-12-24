import { useEffect, useState } from 'react'
import { projects, type Project } from './content'
import { Icon, num, SheetHeading } from './ui'

const W = 158
const H = 40
const at = (n: { col: number; row: number }) => ({ x: 24 + n.col * 206, y: 34 + n.row * 82 })

function Diagram({ project, step }: { project: Project; step: number }) {
  const active = project.trace[step].node
  const find = (id: string) => at(project.nodes.find((n) => n.id === id)!)
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${project.name} diagram`}>
      <svg viewBox="0 0 824 272" className="block w-full min-w-[640px]" role="img" aria-label={project.trace.map((t) => t.text).join('. ')}>
        <defs>
          <marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 8 4 0 8z" fill="var(--wire)" />
          </marker>
        </defs>
        {project.edges.map(([from, to]) => {
          const a = find(from)
          const b = find(to)
          const dir = b.x > a.x ? 1 : -1
          let d
          if (a.x === b.x) {
            const down = b.y > a.y
            d = `M${a.x + W / 2} ${a.y + (down ? H : 0)}V${b.y + (down ? 0 : H)}`
          } else {
            const x1 = a.x + (dir > 0 ? W : 0)
            const x2 = b.x + (dir > 0 ? 0 : W)
            d = `M${x1} ${a.y + H / 2}H${(x1 + x2) / 2}V${b.y + H / 2}H${x2}`
          }
          return <path key={from + to} d={d} fill="none" stroke="var(--wire)" strokeWidth="1.25" markerEnd="url(#tip)" />
        })}
        {project.nodes.map((n) => {
          const { x, y } = at(n)
          const on = n.id === active
          return (
            <g key={n.id}>
              <rect x={x} y={y} width={W} height={H} fill="var(--panel)" stroke={on ? 'var(--hot)' : 'var(--line)'} strokeWidth={on ? 2.5 : 1} />
              <rect x={x + 11} y={y + 17} width="6" height="6" fill={on ? 'var(--hot)' : 'var(--wire)'} />
              <text x={x + 26} y={y + 25} fill="var(--ink)" fontSize="14" className="font-display font-medium">
                {n.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function Detail({ project: p, index }: { project: Project; index: number }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const next = () => setStep((s) => (s + 1) % p.trace.length)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setStep((s) => (s + 1) % p.trace.length), 2400)
    return () => clearInterval(timer)
  }, [playing, p])

  return (
    <article className="plate corners min-w-0">
      <div className="label flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-4 py-3">
        <span><span className="text-hot">P-{num(index + 1)}</span> <span className="text-wire">Fig. 04.{index + 1} / Architecture</span></span>
        <span className="text-soft">{p.context}</span>
      </div>
      <div className="bg-page/60">
        <Diagram project={p} step={step} />
      </div>
      <div className="flex items-center justify-between gap-4 border-y border-line px-4 py-2">
        <p className="min-h-10 content-center text-sm">
          <span className="label mr-3 text-wire">
            Trace <span className="text-hot">{num(step + 1)}/{num(p.trace.length)}</span>
          </span>
          {p.trace[step].text}
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label={playing ? 'Pause trace' : 'Play trace'} onClick={() => setPlaying(!playing)} className="btn size-11 !px-0">
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button type="button" aria-label="Next step" onClick={() => { setPlaying(false); next() }} className="btn size-11 !px-0">
            <Icon name="next" />
          </button>
        </div>
      </div>
      <div className="grid gap-8 p-5 sm:p-7 xl:grid-cols-[1.45fr_1fr]">
        <div>
          <h3 className="font-display text-3xl font-semibold">{p.name}</h3>
          <p className="mt-3 leading-relaxed text-soft">{p.description}</p>
          <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="border border-line px-2 py-1 font-mono text-xs text-wire">{s}</li>
            ))}
          </ul>
          {p.links && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`btn ${i === 0 ? 'btn-hot' : ''}`}>
                  {l.label === 'GitHub' && <Icon name="github" />}
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <div className="border-l-2 border-hot pl-4">
            <p className="label text-hot">Problem</p>
            <p className="mt-1.5 text-sm leading-relaxed">{p.problem}</p>
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-4">
            {p.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end border-t border-wire pt-2">
                <dt className="text-xs leading-snug text-soft">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold whitespace-nowrap">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  )
}

export function Projects({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const index = Math.max(0, projects.findIndex((p) => p.id === selected))
  return (
    <section id="projects" className="mx-auto w-full max-w-[90rem] px-5 py-16 sm:px-12 sm:py-24 xl:pr-20">
      <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
        <div>
          <SheetHeading n={4} title="Projects" />
          <ul className="mt-8">
            {projects.map((p, i) => (
              <li key={p.id} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => onSelect(p.id)}
                  className={`flex w-full cursor-pointer gap-4 border-l-2 px-3 py-3 text-left ${i === index ? 'border-hot bg-panel' : 'border-transparent hover:bg-panel'}`}
                >
                  <span className={`label shrink-0 pt-1 whitespace-nowrap ${i === index ? 'text-hot' : 'text-wire'}`}>P-{num(i + 1)}</span>
                  <span>
                    <span className="block font-display font-semibold">{p.name}</span>
                    <span className="block text-sm leading-snug text-soft">{p.summary}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Detail key={projects[index].id} project={projects[index]} index={index} />
      </div>
    </section>
  )
}
