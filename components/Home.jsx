'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  FiArrowRight,
  FiBookOpen,
  FiCpu,
  FiLayers,
  FiDownload,
  FiCheck,
  FiPlay,
  FiTerminal,
  FiFileText,
} from 'react-icons/fi'
import { Button } from './ui/button'
import { Badge, difficultyVariant } from './ui/badge'
import { Container, SectionHeading, CTASection } from './ui/page'
import { ProjectCardSkeleton, TutorialCardSkeleton } from './ui/skeletons'
import HeroBanner from './HeroBanner'

/* ── Static content ─────────────────────────────────────────── */

const TECH = ['STM32', 'ARM Cortex-M', 'LPC1768', 'Arduino', 'ESP8266', 'FreeRTOS', 'UART', 'SPI', 'I²C', 'CAN', 'DMA', 'Verilog', 'FPGA', 'Embedded C']

const FEATURES = [
  {
    icon: FiBookOpen,
    title: 'Structured tutorials',
    desc: 'Courses that go from register-level basics to RTOS patterns — in the order you actually need them.',
    href: '/tutorials',
  },
  {
    icon: FiLayers,
    title: 'Real projects',
    desc: 'Complete builds with source, schematics and bill of materials. Clone, flash, ship.',
    href: '/projects',
  },
  {
    icon: FiFileText,
    title: 'Deep-dive articles',
    desc: 'Long-form write-ups on peripherals, protocols and debugging techniques used in industry.',
    href: '/articles',
  },
  {
    icon: FiDownload,
    title: 'Free resources',
    desc: 'Datasheets, reference manuals, pinouts and toolchains collected in one place.',
    href: '/resources',
  },
]

const MCU_PLATFORMS = [
  {
    name: 'STM32',
    core: 'ARM Cortex-M3/M4',
    clock: 'up to 168 MHz',
    desc: 'Industry-standard MCUs with DSP, FPU and the HAL/LL driver ecosystem.',
    tag: 'ARM',
  },
  {
    name: 'LPC1768',
    core: 'ARM Cortex-M3',
    clock: '100 MHz',
    desc: 'The academic workhorse for bare-metal, register-level programming.',
    tag: 'NXP',
  },
  {
    name: 'Arduino',
    core: 'AVR ATmega328P',
    clock: '16 MHz',
    desc: 'Fast prototyping with a huge library ecosystem — ideal for IoT experiments.',
    tag: 'AVR',
  },
]

const FALLBACK_PROJECTS = [
  { _id: 'p1', title: 'Smart Irrigation System', description: 'Automated soil-moisture irrigation using ADC sensors on STM32F407.', difficulty: 'intermediate', mcu: 'STM32F407', imageURL: '/iot.jpeg', slug: null },
  { _id: 'p2', title: 'Driver Drowsiness Detection', description: 'IR sensor-based eye-blink pattern recognition on NXP LPC1768.', difficulty: 'advanced', mcu: 'LPC1768', imageURL: '/vlsi1.jpeg', slug: null },
  { _id: 'p3', title: 'IoT Weather Station', description: 'DHT22 + BMP280 sensor fusion, streamed via ESP8266 to a cloud dashboard.', difficulty: 'beginner', mcu: 'Arduino', imageURL: '/iot2.jpg', slug: null },
]

const FALLBACK_TUTORIALS = [
  { _id: 't1', title: 'GPIO: Input, Output & EXTI Interrupts', description: 'Configure digital I/O on STM32 at register level.', imageURL: '/iot3.jpg', slug: 'gpio-input-output-exti-interrupts', articles: [] },
  { _id: 't2', title: 'UART: From Config to Circular Buffers', description: 'From basic configuration to an interrupt-driven receiver.', imageURL: '/iot2.jpg', slug: 'uart-from-config-to-circular-buffers', articles: [] },
  { _id: 't3', title: 'FreeRTOS: Tasks, Queues & Semaphores', description: 'Real-time scheduling and synchronisation, explained.', imageURL: '/vlsi 2.jpg', slug: 'freertos-tasks-scheduling', articles: [] },
]

/* ── Cards ──────────────────────────────────────────────────── */

function ProjectCard({ proj }) {
  const href = proj.slug ? `/projects/${proj.slug}` : '/projects'
  return (
    <Link href={href} className="group flex flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover">
      <div className="relative aspect-[16/9] overflow-hidden bg-ink-100">
        {proj.imageURL ? (
          <img src={proj.imageURL} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full items-center justify-center bg-dots">
            <FiCpu className="h-10 w-10 text-ink-300" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          {proj.difficulty && <Badge variant={difficultyVariant(proj.difficulty)}>{proj.difficulty}</Badge>}
          {proj.mcu && <Badge variant="secondary" className="font-mono normal-case">{proj.mcu}</Badge>}
        </div>
        <h3 className="text-base font-semibold text-ink-900 transition-colors group-hover:text-primary-700">{proj.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{proj.description}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-ink-900">
          View project <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

function TutorialCard({ tut }) {
  const count = tut.articles?.length || 0
  return (
    <Link href={`/tutorials/${tut.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover">
      {tut.imageURL && (
        <div className="relative aspect-[16/9] overflow-hidden bg-ink-100">
          <img src={tut.imageURL} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        {tut.difficulty && (
          <div className="mb-3">
            <Badge variant={difficultyVariant(tut.difficulty)}>{tut.difficulty}</Badge>
          </div>
        )}
        <h3 className="line-clamp-2 text-base font-semibold text-ink-900 transition-colors group-hover:text-primary-700">{tut.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{tut.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5 text-ink-500">
            <FiFileText className="h-3.5 w-3.5" />
            {count > 0 ? `${count} ${count === 1 ? 'lesson' : 'lessons'}` : 'Module'}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-ink-900">
            Start <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* ── Code window used in the simulator showcase ─────────────── */

function CodeWindow() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-ink-400">main.c</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Running
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-ink-300">
        <code>
          <span className="text-ink-500">{'// Blink the on-board LED on PC13\n'}</span>
          <span className="text-sky-400">while</span> (<span className="text-amber-300">1</span>) {'{\n'}
          {'  '}<span className="text-violet-300">HAL_GPIO_TogglePin</span>(GPIOC, GPIO_PIN_13);{'\n'}
          {'  '}<span className="text-violet-300">HAL_Delay</span>(<span className="text-amber-300">500</span>);{'\n'}
          {'  '}<span className="text-violet-300">printf</span>(<span className="text-emerald-300">&quot;tick\n&quot;</span>);{'\n'}
          {'}'}
        </code>
      </pre>
      <div className="border-t border-white/10 bg-ink-950/60 px-5 py-3 font-mono text-xs text-ink-400">
        <span className="text-ink-500">serial ›</span> STM32 Ready! <span className="text-ink-600">·</span> tick <span className="text-ink-600">·</span> tick
      </div>
    </div>
  )
}

/* ── Page ───────────────────────────────────────────────────── */

function Home() {
  const [projects, setProjects] = useState([])
  const [tutorials, setTutorials] = useState([])
  const [loadingProjects, setLoadingProjects] = useState(true)
  const [loadingTutorials, setLoadingTutorials] = useState(true)

  useEffect(() => {
    fetch('/api/projects?featured=true&limit=3')
      .then((r) => r.json())
      .then((json) => { if (json.success) setProjects(json.data.projects || []) })
      .catch(() => {})
      .finally(() => setLoadingProjects(false))

    fetch('/api/tutorials?featured=true&limit=3')
      .then((r) => r.json())
      .then((json) => { if (json.success) setTutorials(json.data.tutorials || []) })
      .catch(() => {})
      .finally(() => setLoadingTutorials(false))
  }, [])

  const projectList = projects.length ? projects : FALLBACK_PROJECTS
  const tutorialList = tutorials.length ? tutorials : FALLBACK_TUTORIALS

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid mask-radial" />
        <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary-400/15 blur-3xl" />

        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="animate-slide-up">
            <Link
              href="/simulator"
              className="group mb-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white py-1 pl-1 pr-3 text-sm shadow-xs transition-colors hover:border-ink-300"
            >
              <span className="rounded-full bg-primary-600 px-2 py-0.5 text-xs font-semibold text-white">New</span>
              <span className="text-ink-600">
                STM32 simulator<span className="hidden sm:inline">, right in your browser</span>
              </span>
              <FiArrowRight className="h-3.5 w-3.5 text-ink-400 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tightest text-ink-900 sm:text-6xl xl:text-[4rem]">
              Learn embedded systems
              <span className="block text-ink-400">by building real hardware.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              Structured tutorials, production-style projects and a browser-based STM32 simulator — everything you need to go
              from blinking an LED to shipping firmware.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/tutorials" size="lg" iconRight={<FiArrowRight className="h-4 w-4" />}>
                Start learning
              </Button>
              <Button href="/simulator" variant="secondary" size="lg" icon={<FiPlay className="h-4 w-4" />}>
                Try the simulator
              </Button>
            </div>

            <ul className="mt-10 grid max-w-lg grid-cols-1 gap-2.5 text-sm text-ink-600 sm:grid-cols-2">
              {['Free & open source', 'Register-level to RTOS', 'Source code for every project', 'No hardware needed to start'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <FiCheck className="h-4 w-4 flex-shrink-0 text-primary-600" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in lg:pl-4" style={{ animationDelay: '150ms' }}>
            <HeroBanner />
          </div>
        </Container>
      </section>

      {/* ── Tech marquee ── */}
      <section aria-label="Technologies covered" className="border-y border-ink-200 bg-ink-50/60 py-6">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 pr-10">
            {[...TECH, ...TECH].map((t, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-sm font-medium text-ink-400">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Everything in one place"
            title="A complete path from first blink to production firmware"
            description="Harvegen pairs theory with practice — every concept you read about, you build."
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc, href }) => (
              <Link key={title} href={href} className="group bg-white p-6 transition-colors hover:bg-ink-50/70 sm:p-8">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700 shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                  Explore <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Featured projects ── */}
      <section className="border-t border-ink-200 bg-ink-50/50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Featured work"
            title="Featured projects"
            description="Curated builds that develop real-world embedded skills from the ground up."
            action={
              <Button href="/projects" variant="secondary" iconRight={<FiArrowRight className="h-4 w-4" />}>
                All projects
              </Button>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loadingProjects
              ? Array.from({ length: 3 }).map((_, i) => <ProjectCardSkeleton key={i} />)
              : projectList.map((p) => <ProjectCard key={p._id} proj={p} />)}
          </div>
        </Container>
      </section>

      {/* ── Latest modules ── */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Learning path"
            title="Latest modules"
            description="Step-by-step guides from register-level basics to production RTOS patterns."
            action={
              <Button href="/tutorials" variant="secondary" iconRight={<FiArrowRight className="h-4 w-4" />}>
                All modules
              </Button>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loadingTutorials
              ? Array.from({ length: 3 }).map((_, i) => <TutorialCardSkeleton key={i} />)
              : tutorialList.map((t) => <TutorialCard key={t._id} tut={t} />)}
          </div>
        </Container>
      </section>

      {/* ── Simulator showcase ── */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-20 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-radial" />
        <div aria-hidden className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-primary-600/25 blur-3xl" />
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow mb-3 text-primary-400">STM32 simulator</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Write firmware. Wire the circuit. Press play.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-300">
              Prototype on a virtual STM32F103 “Blue Pill” without touching hardware. Drop in LEDs, buttons and sensors,
              generate starter code from your circuit, and watch GPIO and serial output update live.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-ink-300">
              {[
                'HAL-aware C validation with line-level errors',
                'Drag-and-drop circuit canvas with pin tracing',
                'Generate main.c and diagram.json from your wiring',
                'Built-in serial monitor',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md bg-white/5 ring-1 ring-inset ring-white/10">
                    <FiCheck className="h-3 w-3 text-primary-400" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/simulator" variant="inverse" size="lg" icon={<FiTerminal className="h-4 w-4" />}>
                Launch simulator
              </Button>
              <Button href="/microcontrollers" variant="inverse-outline" size="lg">
                Learn about STM32
              </Button>
            </div>
          </div>
          <CodeWindow />
        </Container>
      </section>

      {/* ── MCU platforms ── */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Platforms"
            title="Organised by microcontroller family"
            description="Pick a platform and follow tutorials and projects built specifically for it."
            action={
              <Button href="/microcontrollers" variant="secondary" iconRight={<FiArrowRight className="h-4 w-4" />}>
                Platform guide
              </Button>
            }
          />
          <div className="grid gap-6 md:grid-cols-3">
            {MCU_PLATFORMS.map((mcu) => (
              <Link
                key={mcu.name}
                href="/microcontrollers"
                className="group overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-ink-300 hover:shadow-card-hover"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden border-b border-ink-100 bg-ink-50">
                  <div aria-hidden className="absolute inset-0 bg-dots mask-fade-b" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-ink-200 bg-white shadow-card transition-transform duration-300 group-hover:-translate-y-0.5">
                    <FiCpu className="h-7 w-7 text-ink-700" />
                    <span className="absolute -bottom-2.5 rounded-md border border-ink-200 bg-white px-1.5 font-mono text-[10px] font-medium text-ink-500">{mcu.tag}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-ink-900">{mcu.name}</h3>
                    <FiArrowRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-900" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{mcu.desc}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-ink-100 pt-4 text-xs">
                    <div>
                      <dt className="text-ink-400">Core</dt>
                      <dd className="mt-0.5 font-mono font-medium text-ink-800">{mcu.core}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-400">Clock</dt>
                      <dd className="mt-0.5 font-mono font-medium text-ink-800">{mcu.clock}</dd>
                    </div>
                  </dl>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        className="pt-0"
        title="Ready to build something real?"
        description="All source code, schematics and datasheets are free. Start with a tutorial or jump straight into a project."
        primary={{ label: 'Start a project', href: '/projects' }}
        secondary={{ label: 'Browse resources', href: '/resources' }}
      />
    </>
  )
}

export default Home
