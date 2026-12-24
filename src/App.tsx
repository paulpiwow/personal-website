import { useRef, useState, type FormEvent } from 'react'
import { about, education, figures, focus, jobs, profile, projects, skills } from './content'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Icon, num, SheetHeading, useOnScroll, wrap } from './ui'

const sections = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']

function Header() {
  const [active, setActive] = useState('Home')
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'dark')
  const next = theme === 'dark' ? 'light' : 'dark'

  useOnScroll(() => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    const passed = sections.filter((s) => document.getElementById(s.toLowerCase())!.getBoundingClientRect().top < innerHeight * 0.4)
    setActive(atEnd ? 'Contact' : (passed.at(-1) ?? 'Home'))
  })

  const toggle = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
    setTheme(next)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-12">
        <a href="#home" className="label flex min-h-11 items-center gap-3">
          <span aria-hidden="true" className="relative grid size-9 place-items-center border border-wire font-display text-sm font-bold tracking-normal">
            PP
            <span className="absolute -top-0.5 -right-0.5 size-1.5 bg-hot" />
          </span>
          P. Piwowarski
        </a>
        <div className="flex items-center gap-5 xl:gap-7">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-5 xl:gap-7">
              {sections.map((s, i) => (
                <li key={s}>
                  <a
                    href={`#${s.toLowerCase()}`}
                    aria-current={active === s ? 'location' : undefined}
                    className={`label flex h-16 items-center gap-1.5 border-b-2 ${active === s ? 'border-hot font-bold' : 'border-transparent text-soft hover:text-ink'}`}
                  >
                    <span aria-hidden="true" className={active === s ? 'text-hot' : 'text-wire'}>{num(i + 1)}</span>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" onClick={toggle} aria-label={`Switch to ${next === 'light' ? 'paper (light)' : 'blueprint (dark)'} theme`} className="btn">
            <Icon name={next === 'light' ? 'sun' : 'grid'} />
            <span className="hidden sm:inline">{next === 'light' ? 'Paper' : 'Blueprint'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

/** The scale down the right edge that tracks how far you've scrolled. */
function Ruler() {
  const [pct, setPct] = useState(0)
  useOnScroll(() => {
    const max = document.documentElement.scrollHeight - innerHeight
    setPct(max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 0)
  })
  return (
    <div aria-hidden="true" className="pointer-events-none fixed top-24 right-4 bottom-16 z-10 hidden w-8 flex-col items-end xl:flex">
      <span className="label text-hot">{String(pct).padStart(3, '0')}</span>
      <div className="relative mt-3 w-3 flex-1 border-r border-line bg-[repeating-linear-gradient(var(--line)_0_1px,transparent_1px_10px)]">
        <span className="absolute -left-3 size-2 -translate-y-1/2 rotate-45 border border-hot bg-page" style={{ top: `${pct}%` }} />
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className={`${wrap} py-16 sm:py-24`}>
      <SheetHeading n={2} title="About" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div className="plate corners p-6">
          <span aria-hidden="true" className="label tab">Fig. 02 / Education</span>
          <h3 className="font-display text-2xl font-semibold">{education.school}</h3>
          <p className="mt-1 text-soft">{education.degree}</p>
          <dl className="mt-5 grid grid-cols-2 border border-line">
            <div className="border-r border-line p-3">
              <dt className="label text-wire">Graduation</dt>
              <dd className="mt-1">{education.graduation}</dd>
            </div>
            <div className="p-3">
              <dt className="label text-wire">GPA</dt>
              <dd className="mt-1">{education.gpa}</dd>
            </div>
            <div className="col-span-2 border-t border-line p-3">
              <dt className="label text-wire">Relevant coursework</dt>
              <dd className="mt-1 leading-relaxed">{education.coursework.join(' / ')}</dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="text-lg leading-relaxed">{about.lead}</p>
          <p className="mt-4 text-lg leading-relaxed text-soft">{about.more}</p>
          <div className="relative mt-8 border border-dashed border-hot bg-panel p-5">
            <p className="label tab !text-hot">Note 1 / {about.noteTitle}</p>
            <p className="leading-relaxed">{about.note}</p>
          </div>
        </div>
      </div>
      <h3 className="label mt-14 flex items-center gap-3 text-wire">
        Spec sheet <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </h3>
      <dl className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {focus.map((f, i) => (
          <div key={f.title} className="bg-panel p-5">
            <dt>
              <span aria-hidden="true" className="label text-hot">D-{num(i + 1)}</span>
              <span className="mt-1 block font-display text-lg font-semibold">{f.title}</span>
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-soft">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState(0)
  const [filled, setFilled] = useState(0)
  useOnScroll(() => {
    const el = list.current!
    const mark = innerHeight * 0.45
    const tops = [...el.children].map((c) => c.getBoundingClientRect().top)
    setCurrent(Math.max(0, tops.filter((t) => t < mark).length - 1))
    const box = el.getBoundingClientRect()
    setFilled(Math.round(Math.min(1, Math.max(0, (mark - box.top) / box.height)) * 100))
  })
  const job = jobs[current]
  return (
    <section id="experience" className={`${wrap} py-16 sm:py-24`}>
      <SheetHeading n={3} title="Experience" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-28">
            <div aria-hidden="true" className="plate mb-8 hidden p-5 lg:block">
              <span className="label tab">Fig. 03 / Readout</span>
              <p className="font-display text-5xl font-semibold">{job.dates.match(/\d{4}/)![0]}</p>
              <p className="label mt-3 text-wire">R-{num(current + 1)} / {num(jobs.length)}</p>
              <div className="mt-2 flex gap-1">
                {jobs.map((j, i) => (
                  <span key={j.company} className={`h-1.5 flex-1 ${i <= current ? 'bg-hot' : 'bg-line'}`} />
                ))}
              </div>
              <p className="mt-4 min-h-12 border-t border-line pt-4 font-display leading-snug font-semibold">{job.company}</p>
              <p className="mt-1 font-mono text-xs text-soft">{job.dates}</p>
            </div>
            <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-2">
              {figures.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end bg-panel p-3.5">
                  <dt className="font-mono text-xs text-soft">{f.label}</dt>
                  <dd className="font-display text-2xl font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="relative pl-7 sm:pl-10">
          <span aria-hidden="true" className="absolute inset-y-0 left-[5px] w-0.5 bg-line" />
          <span aria-hidden="true" className="absolute top-0 left-[5px] w-0.5 bg-hot" style={{ height: `${filled}%` }} />
          <ol ref={list} className="space-y-8">
            {jobs.map((j, i) => (
              <li key={j.company} className="plate p-5 sm:p-7">
                <span aria-hidden="true" className={`absolute top-7 -left-[29px] size-3 border-2 bg-page sm:-left-[41px] ${i <= current ? 'border-hot' : 'border-wire'}`} />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs">
                  <span aria-hidden="true" className="text-hot">R-{num(i + 1)}</span>
                  <span className="font-semibold uppercase">{j.dates}</span>
                  <span className="text-soft">{j.location}</span>
                  <span className={`border px-2 py-0.5 uppercase ${j.tag === 'Current' ? 'border-hot text-hot' : 'border-line text-wire'}`}>{j.tag}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold">{j.role}</h3>
                <p className="text-wire">{j.company}</p>
                <ul className="mt-4 space-y-3">
                  {j.points.map((p) => (
                    <li key={p} className="relative pl-6 leading-relaxed before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-3 before:bg-wire">
                      {p}
                    </li>
                  ))}
                </ul>
                {j.stack.length > 0 && (
                  <p className="mt-5 border-t border-line pt-4 font-mono text-xs leading-relaxed text-wire">{j.stack.join(' / ')}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const [filter, setFilter] = useState('')
  const total = skills.reduce((n, s) => n + s.items.length, 0)
  const rows = [{ code: '', group: 'All parts', qty: total }, ...skills.map((s) => ({ ...s, qty: s.items.length }))]
  return (
    <section id="skills" className={`${wrap} py-16 sm:py-24`}>
      <SheetHeading n={5} title="Skills" />
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <div className="plate lg:sticky lg:top-28 lg:order-2">
          <span aria-hidden="true" className="label tab">BOM / Filter</span>
          <ul className="pt-4 pb-1">
            {rows.map((r) => (
              <li key={r.group}>
                <button
                  type="button"
                  aria-pressed={filter === r.code}
                  onClick={() => setFilter(r.code)}
                  className={`flex min-h-11 w-full cursor-pointer items-center gap-3 border-l-2 px-4 text-left ${filter === r.code ? 'border-hot bg-page' : 'border-transparent text-soft hover:text-ink'}`}
                >
                  <span aria-hidden="true" className="label w-9 text-wire">{r.code || '*'}</span>
                  <span className="flex-1">{r.group}</span>
                  <span className="font-mono text-xs">{r.qty}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-11 lg:min-h-[38rem]">
          {skills
            .filter((s) => !filter || s.code === filter)
            .map((s) => (
              <div key={s.code}>
                <h3 className="flex items-center gap-3">
                  <span aria-hidden="true" className="label text-wire">{s.code}</span>
                  <span className="font-display text-xl font-semibold">{s.group}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                  <span aria-hidden="true" className="label text-soft">{s.items.length} parts</span>
                </h3>
                <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
                  {s.items.map((item, i) => (
                    <li key={item} className="plate chip px-3 py-2.5">
                      <span aria-hidden="true" className="block font-mono text-[0.6875rem] text-soft">{s.code}-{num(i + 1)}</span>
                      <span className="font-mono text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  // There's no server behind this site, so the form hands the message to the
  // visitor's own email app.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = `${data.get('message')}\n\n${data.get('name')}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`
  }
  const notes = [
    { name: 'Email', text: profile.email, href: `mailto:${profile.email}` },
    { name: 'Location', text: profile.location },
    { name: 'GitHub', text: 'paulpiwow', href: profile.github },
    { name: 'LinkedIn', text: 'paul-piwowarski', href: profile.linkedin },
    { name: 'Résumé', text: 'Open PDF', href: profile.resume },
  ]
  return (
    <section id="contact" className={`${wrap} py-16 sm:py-24`}>
      <SheetHeading n={6} title="Contact" />
      <a href={`mailto:${profile.email}`} className="plate corners group mt-12 flex items-center justify-between gap-5 p-5 hover:border-hot sm:p-8">
        <span className="min-w-0">
          <span className="label text-hot">Email me</span>
          <span className="mt-1 block font-display text-[clamp(1.05rem,4.9vw,3.25rem)] font-semibold tracking-tight">{profile.email}</span>
        </span>
        <span className="hidden size-16 shrink-0 place-items-center bg-[var(--hotfill)] text-hotink sm:grid">
          <Icon name="send" className="size-6" />
        </span>
      </a>
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
        <div className="plate corners px-5 pt-6 pb-3">
          <h3 className="label tab">Notes / Contact</h3>
          <dl>
            {notes.map((n, i) => (
              <div key={n.name} className="flex min-h-12 items-center gap-3 border-b border-line last:border-0">
                <dt className="label text-wire"><span aria-hidden="true" className="mr-2 text-soft">{num(i + 1)}</span>{n.name}</dt>
                <dd className="ml-auto text-right text-sm">
                  {n.href ? <a href={n.href} className="inline-flex min-h-11 items-center hover:text-hot">{n.text}</a> : n.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <form onSubmit={send} className="plate corners grid gap-5 p-5 pt-7 sm:grid-cols-2 sm:p-7">
          <h3 className="label tab">Form 06-A / Message</h3>
          <label>
            <span className="label mb-1.5 block text-wire">Name</span>
            <input id="name" name="name" autoComplete="name" required className="field" />
          </label>
          <label>
            <span className="label mb-1.5 block text-wire">Subject</span>
            <input id="subject" name="subject" required className="field" />
          </label>
          <label className="sm:col-span-2">
            <span className="label mb-1.5 block text-wire">Message</span>
            <textarea id="message" name="message" rows={5} required className="field block" />
          </label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button className="btn btn-hot"><Icon name="send" /> Write email</button>
            <p className="text-sm text-soft">Opens in your email app, ready to send.</p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  const [project, setProject] = useState(projects[0].id)
  return (
    <>
      <Header />
      <Ruler />
      <main>
        <Hero onOpen={setProject} />
        <About />
        <Experience />
        <Projects selected={project} onSelect={setProject} />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
