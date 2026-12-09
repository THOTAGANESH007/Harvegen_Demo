'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from './ui/button'
import { Badge, difficultyVariant } from './ui/badge'
import { Container, PageHeader } from './ui/page'
import {
  FiCpu,
  FiGlobe,
  FiRadio,
  FiLayers,
  FiZap,
  FiSettings,
  FiBookOpen,
  FiCheck,
  FiClock,
  FiPlay,
  FiChevronRight,
  FiArrowRight,
} from 'react-icons/fi'

const levelVariant = (level) => (String(level).toLowerCase() === 'medium' ? 'warning' : difficultyVariant(level))

const families = [
  {
    id: 'lpc',
    nav: 'LPC1768',
    vendor: 'NXP',
    title: 'LPC1768 — NXP ARM Cortex-M3',
    summary: '32-bit Cortex-M3 at 100 MHz. Bare-metal register-level programming powerhouse.',
    image: '/vlsi 2.jpeg',
    specs: [
      { key: 'Core', val: 'ARM Cortex-M3' },
      { key: 'Clock', val: '100 MHz' },
      { key: 'Flash', val: '512 KB' },
      { key: 'SRAM', val: '64 KB' },
      { key: 'GPIO Pins', val: '70' },
      { key: 'ADC', val: '12-bit, 8ch' },
      { key: 'UART', val: '4× UART' },
      { key: 'Supply', val: '3.3 V' },
    ],
    features: [
      'Bare-metal, register-level programming',
      'Pin function selection via PINSEL registers',
      'Four UARTs with interrupt-driven FIFOs',
      '12-bit, 8-channel ADC',
    ],
    tutorials: [
      { title: 'GPIO via PINSEL Registers', desc: 'Configure I/O ports, set pin directions bare-metal, and blink LEDs on MBED board.', time: '20 min', level: 'Beginner', icon: FiSettings },
      { title: 'UART0 on LPC1768', desc: 'Set baud rate, configure UART0, implement interrupt-driven receive with FIFO.', time: '30 min', level: 'Intermediate', icon: FiRadio },
    ],
    projects: [
      { title: 'Driver Drowsiness Detection', desc: 'IR eye-blink detection with pattern recognition and buzzer/LED alert system.', level: 'Advanced', mcu: 'LPC1768', image: '/vlsi1.jpeg' },
      { title: 'Smart Door Lock', desc: 'RFID + keypad auth with solenoid lock and I2C EEPROM access log.', level: 'Medium', mcu: 'LPC1768', image: '/iot3.jpg' },
    ],
  },
  {
    id: 'stm32',
    nav: 'STM32',
    vendor: 'STMicroelectronics',
    title: 'STM32 — ST ARM Cortex-M4',
    summary: 'Industry-standard up to 168 MHz with FPU, 12-bit ADC, and rich peripheral set.',
    icon: FiCpu,
    specs: [
      { key: 'Core', val: 'ARM Cortex-M4' },
      { key: 'Clock', val: '168 MHz' },
      { key: 'Flash', val: '1 MB' },
      { key: 'SRAM', val: '192 KB' },
    ],
    features: [
      'Hardware FPU for DSP workloads',
      'HAL libraries and CubeMX code generation',
      'First-class FreeRTOS / CMSIS-RTOS2 support',
      'Rich peripheral set with 12-bit ADC',
    ],
    simulator: true,
    tutorials: [
      { title: 'STM32 GPIO & HAL Library', desc: 'HAL_GPIO_WritePin, interrupt callbacks, and EXTI lines with CubeMX generation.', time: '25 min', level: 'Beginner', icon: FiSettings },
      { title: 'FreeRTOS on STM32', desc: 'Set up FreeRTOS with CubeMX, create tasks, use CMSIS RTOS2 API wrappers.', time: '50 min', level: 'Advanced', icon: FiLayers },
    ],
    projects: [
      { title: 'Smart Irrigation System', desc: 'ADC moisture sensing, relay pump control, UART logging on STM32F407.', level: 'Medium', mcu: 'STM32F407', image: '/iot.jpeg' },
      { title: 'Autonomous Rover', desc: 'FreeRTOS multi-task obstacle avoidance + path planning on STM32F411.', level: 'Advanced', mcu: 'STM32F411', image: '/vlsi 2.jpg' },
    ],
  },
  {
    id: 'arduino',
    nav: 'Arduino',
    vendor: 'Microchip / Arduino',
    title: 'Arduino — ATmega Ecosystem',
    summary: 'Beginner-friendly platform. Massive library support, easy IDE, perfect for prototyping.',
    icon: FiZap,
    specs: [
      { key: 'Core (Uno)', val: 'ATmega328P' },
      { key: 'Clock', val: '16 MHz' },
      { key: 'Flash', val: '32 KB' },
      { key: 'SRAM', val: '2 KB' },
    ],
    features: [
      'Beginner-friendly IDE and sketch structure',
      'Massive community library ecosystem',
      'Built-in Serial Monitor for debugging',
      'Ideal for fast prototyping',
    ],
    tutorials: [
      { title: 'Arduino — Getting Started', desc: 'Install IDE, understand sketch structure, blink LED, and use Serial Monitor.', time: '15 min', level: 'Beginner', icon: FiBookOpen },
      { title: 'Sensors & analogRead()', desc: 'Interface DHT22, BMP280, and LDR. Use I2C/SPI libraries for sensor fusion.', time: '25 min', level: 'Beginner', icon: FiGlobe },
    ],
    projects: [
      { title: 'IoT Weather Station', desc: 'DHT22 + BMP280 with ESP8266 uploading to Blynk cloud dashboard.', level: 'Beginner', mcu: 'Arduino Uno', image: '/iot2.jpg' },
      { title: 'Line Follower Robot', desc: 'PID-controlled IR sensor array line tracking on Arduino Nano.', level: 'Medium', mcu: 'Arduino Nano', image: '/iot3.jpg' },
    ],
  },
]

function SubHeading({ children, href }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-sm font-semibold text-ink-900">{children}</h3>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700">
          View all <FiArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      )}
    </div>
  )
}

function SimulatorBanner() {
  return (
    <div className="relative isolate overflow-hidden rounded-xl bg-ink-950 p-6 shadow-card sm:p-8">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-radial" />
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-primary-300">
          <FiCpu className="h-6 w-6" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant="brand">New</Badge>
            <span className="font-mono text-xs text-ink-400">Browser-based · No install needed</span>
          </div>
          <h3 className="text-lg font-semibold text-white">STM32 Simulator</h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-300">
            Write real C/HAL code in the Monaco editor, press Play — and watch the virtual STM32F103C8 execute it live. GPIO pins respond, the
            onboard LED blinks, and the Serial Monitor streams your <code className="font-mono text-primary-300">printf()</code> output in real-time.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {['HAL API', 'GPIO', 'printf()', 'LED Blink', 'Delay'].map((f) => (
              <span key={f} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-ink-300">
                {f}
              </span>
            ))}
          </div>
        </div>
        <Button href="/simulator" variant="inverse" className="shrink-0" icon={<FiPlay className="h-4 w-4" />}>
          Launch Simulator
        </Button>
      </div>
    </div>
  )
}

function FamilySection({ family, index }) {
  const Icon = family.icon
  return (
    <section id={family.id} className={`scroll-mt-32 py-16 sm:py-20 ${index % 2 === 1 ? 'border-y border-ink-200 bg-ink-50/60' : ''}`}>
      <Container>
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-ink-200 bg-white text-ink-700 shadow-xs">
            {family.image ? (
              <img src={family.image} alt={family.nav} className="h-full w-full object-cover" />
            ) : (
              <Icon className="h-6 w-6" aria-hidden />
            )}
          </div>
          <div>
            <p className="eyebrow mb-1.5">{family.vendor}</p>
            <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">{family.title}</h2>
            <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-ink-600">{family.summary}</p>
          </div>
        </div>

        {/* Specs + features */}
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="surface overflow-hidden lg:col-span-3">
            <div className="border-b border-ink-100 px-5 py-3">
              <h3 className="text-sm font-semibold text-ink-900">Specifications</h3>
            </div>
            <dl className="grid sm:grid-cols-2 sm:divide-x sm:divide-ink-100">
              {[0, 1].map((col) => {
                const half = Math.ceil(family.specs.length / 2)
                const items = family.specs.slice(col * half, col * half + half)
                return (
                  <div key={col} className={`divide-y divide-ink-100 ${col === 1 ? 'border-t border-ink-100 sm:border-t-0' : ''}`}>
                    {items.map((spec) => (
                      <div key={spec.key} className="flex items-center justify-between gap-4 px-5 py-3">
                        <dt className="text-sm text-ink-500">{spec.key}</dt>
                        <dd className="font-mono text-sm font-medium text-ink-900">{spec.val}</dd>
                      </div>
                    ))}
                  </div>
                )
              })}
            </dl>
          </div>
          <div className="surface p-5 lg:col-span-2">
            <h3 className="text-sm font-semibold text-ink-900">Highlights</h3>
            <ul className="mt-4 space-y-3">
              {family.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-600">
                  <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {family.simulator && (
          <div className="mt-6">
            <SimulatorBanner />
          </div>
        )}

        {/* Tutorials + projects */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <SubHeading href="/tutorials">{family.nav} tutorials</SubHeading>
            <div className="flex flex-col gap-3">
              {family.tutorials.map((tut) => (
                <Link
                  href="/tutorials"
                  key={tut.title}
                  className="surface-interactive group flex items-start gap-4 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700">
                    <tut.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-ink-900 group-hover:text-primary-700">{tut.title}</h4>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-600">{tut.desc}</p>
                    <div className="mt-2.5 flex items-center gap-3 text-xs text-ink-500">
                      <span className="inline-flex items-center gap-1">
                        <FiClock className="h-3.5 w-3.5" aria-hidden /> {tut.time}
                      </span>
                      <Badge variant={levelVariant(tut.level)}>{tut.level}</Badge>
                    </div>
                  </div>
                  <FiChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-300 group-hover:text-ink-500" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <SubHeading href="/projects">{family.nav} projects</SubHeading>
            <div className="flex flex-col gap-3">
              {family.projects.map((proj) => (
                <article key={proj.title} className="surface-interactive flex items-start gap-4 p-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-ink-200 bg-ink-100">
                    <img src={proj.image} alt={proj.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-ink-900">{proj.title}</h4>
                      <Badge variant={levelVariant(proj.level)}>{proj.level}</Badge>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-600">{proj.desc}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-ink-500">{proj.mcu}</span>
                      <Button variant="secondary" size="sm">
                        View details
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Microcontrollers() {
  const [active, setActive] = useState(families[0].id)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    families.forEach((f) => {
      const el = document.getElementById(f.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Microcontrollers' }]}
        eyebrow="MCU platforms"
        title="Microcontroller platform guide"
        description="Architecture, peripherals, specs, and curated tutorials + projects for each MCU family."
      />

      {/* Anchor nav */}
      <nav aria-label="MCU families" className="sticky top-16 z-30 border-b border-ink-200 bg-white/85 backdrop-blur">
        <Container>
          <div className="flex gap-1 overflow-x-auto py-2">
            {families.map((f) => {
              const isActive = active === f.id
              return (
                <a
                  key={f.id}
                  href={`#${f.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex h-9 shrink-0 items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
                  }`}
                >
                  {f.nav}
                </a>
              )
            })}
          </div>
        </Container>
      </nav>

      <main className="bg-white">
        {families.map((family, i) => (
          <FamilySection key={family.id} family={family} index={i} />
        ))}
      </main>
    </>
  )
}

export default Microcontrollers
