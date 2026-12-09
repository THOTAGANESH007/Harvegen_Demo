'use client'

import { FiDownload, FiGithub, FiFileText, FiTool, FiCode, FiDatabase, FiChevronRight } from 'react-icons/fi'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Container, PageHeader, SectionHeading } from './ui/page'

const sourceCode = [
  {
    name: 'Smart Irrigation System — STM32F407',
    meta: 'Keil µVision Project · 2.3 MB · C / HAL',
    description: 'Complete source code with sensor integration, relay control, and cloud connectivity.',
    tags: ['STM32', 'C', 'HAL', 'IoT'],
    image: '/iot.jpeg',
  },
  {
    name: 'Driver Drowsiness Detection — LPC1768',
    meta: 'Keil µVision Project · 1.8 MB · Bare-Metal C',
    description: 'IR sensor array processing with pattern recognition algorithms and alert system.',
    tags: ['LPC1768', 'C', 'Bare-Metal', 'Safety'],
    image: '/vlsi1.jpeg',
  },
  {
    name: 'IoT Weather Station — Arduino + ESP8266',
    meta: 'Arduino IDE Sketch · 890 KB · C++',
    description: 'Sensor fusion implementation with Blynk dashboard integration.',
    tags: ['Arduino', 'C++', 'ESP8266', 'Blynk'],
    image: '/iot2.jpg',
  },
  {
    name: 'Autonomous Rover — STM32F411 + FreeRTOS',
    meta: 'STM32CubeIDE Project · 3.1 MB · C',
    description: 'Multi-task obstacle avoidance with path planning and sensor fusion.',
    tags: ['STM32', 'FreeRTOS', 'C', 'Robotics'],
    image: '/vlsi 2.jpg',
  },
]

const datasheets = [
  {
    name: 'LPC1768 User Manual — NXP UM10360',
    meta: 'PDF · 840 pages · NXP Semiconductors',
    description: 'Complete reference for LPC1768 ARM Cortex-M3 microcontroller.',
  },
  {
    name: 'STM32F407 Reference Manual — ST RM0090',
    meta: 'PDF · 1747 pages · STMicroelectronics',
    description: 'Comprehensive guide for STM32F407 series microcontrollers.',
  },
  {
    name: 'ATmega328P Datasheet — Microchip DS40002061',
    meta: 'PDF · 660 pages · Microchip Technology',
    description: "Official datasheet for Arduino Uno's main microcontroller.",
  },
  {
    name: 'ESP8266 WiFi Module Datasheet',
    meta: 'PDF · 156 pages · Espressif Systems',
    description: 'Complete specifications for ESP8266 WiFi connectivity module.',
  },
]

const tools = [
  {
    name: 'STM32CubeIDE',
    desc: 'Free Eclipse-based IDE from ST with code generation, HAL libraries, and integrated GDB debugger.',
    badge: 'Free · st.com',
    features: ['Code Generation', 'HAL Libraries', 'GDB Debugger', 'FreeRTOS Support'],
  },
  {
    name: 'Keil µVision 5',
    desc: 'Industry-standard ARM IDE. Free with 32 KB code limit.',
    badge: 'Free (limited) · keil.com',
    features: ['Professional Debugging', 'RTOS Support', 'Extensive Libraries', 'Industry Standard'],
  },
  {
    name: 'Arduino IDE 2.x',
    desc: 'Modern IDE with integrated debugger, board manager, library manager.',
    badge: 'Free · arduino.cc',
    features: ['Beginner Friendly', 'Integrated Debugger', 'Library Manager', 'Cross Platform'],
  },
  {
    name: 'PlatformIO',
    desc: 'VS Code extension with 1000+ boards, unified build system.',
    badge: 'Free · platformio.org',
    features: ['VS Code Integration', '1000+ Boards', 'Unified Build System', 'Modern Toolchain'],
  },
  {
    name: 'STM32CubeMX',
    desc: 'Graphical tool for configuring STM32 microcontrollers and generating initialization code.',
    badge: 'Free · st.com',
    features: ['Pin Configuration', 'Clock Tree', 'Middleware Integration', 'Code Generation'],
  },
  {
    name: 'Oscilloscope Software',
    desc: 'PC-based oscilloscope and logic analyzer tools for debugging and analysis.',
    badge: 'Various Options',
    features: ['Signal Analysis', 'Protocol Decoding', 'Data Logging', 'Real-time Monitoring'],
  },
]

const quickLinks = [
  { title: 'Code Examples', subtitle: 'Ready-to-use code snippets', icon: FiCode, items: ['GPIO Examples', 'UART Examples', 'Timer Examples'] },
  { title: 'Component Libraries', subtitle: 'Libraries and drivers', icon: FiDatabase, items: ['Sensor Libraries', 'Display Drivers', 'Communication Protocols'] },
  { title: 'Development Tools', subtitle: 'Utilities and helpers', icon: FiTool, items: ['Pinout Tools', 'Clock Calculators', 'Memory Maps'] },
]

function IconTile({ icon: Icon }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700 shadow-xs">
      <Icon className="h-5 w-5" aria-hidden />
    </div>
  )
}

function Resources() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
        eyebrow="Downloads"
        title="Free resources & downloads"
        description="Source code, datasheets, circuit schematics, and development tools. Everything you need — no sign-up required."
      />

      <main className="bg-white pb-24">
        <Container>
          {/* GitHub banner */}
          <div className="surface -mt-8 relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-white">
              <FiGithub className="h-6 w-6" aria-hidden />
            </div>
            <div className="flex-1">
              <h2 className="text-base font-semibold text-ink-900">All source code is on GitHub</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-600">
                Every project and tutorial has a companion GitHub repo. Fork, clone, and contribute — MIT licensed.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="dark" href="https://github.com" target="blank" icon={<FiGithub className="h-4 w-4" />}>
                View on GitHub
              </Button>
              <Button variant="secondary" icon={<FiDownload className="h-4 w-4" />}>
                Download all
              </Button>
            </div>
          </div>

          {/* Source code */}
          <section className="border-b border-ink-200 py-16 sm:py-20">
            <SectionHeading
              eyebrow="Source code"
              title="Project source code"
              description="Complete, well-documented source code for all projects with build instructions and dependencies."
            />
            <ul className="surface divide-y divide-ink-100 overflow-hidden">
              {sourceCode.map((res) => (
                <li key={res.name} className="flex flex-col gap-4 p-5 transition-colors hover:bg-ink-50/60 sm:flex-row sm:items-center sm:gap-5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-ink-200 bg-ink-100">
                    <img src={res.image} alt={res.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-ink-900">{res.name}</h3>
                    <p className="mt-0.5 font-mono text-xs text-ink-500">{res.meta}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{res.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {res.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="font-mono normal-case">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button variant="secondary" size="sm" icon={<FiDownload className="h-3.5 w-3.5" />}>
                      Download
                    </Button>
                    <Button variant="ghost" size="sm" icon={<FiCode className="h-3.5 w-3.5" />}>
                      View code
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Datasheets */}
          <section className="border-b border-ink-200 py-16 sm:py-20">
            <SectionHeading
              eyebrow="Documentation"
              title="MCU & component datasheets"
              description="Official documentation for all microcontrollers and components used in our projects."
            />
            <ul className="surface divide-y divide-ink-100 overflow-hidden">
              {datasheets.map((res) => (
                <li key={res.name} className="flex flex-col gap-4 p-5 transition-colors hover:bg-ink-50/60 sm:flex-row sm:items-center sm:gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600">
                    <FiFileText className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-ink-900">{res.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-600">{res.description}</p>
                    <p className="mt-1 font-mono text-xs text-ink-500">{res.meta}</p>
                  </div>
                  <Button variant="secondary" size="sm" className="shrink-0 self-start sm:self-center" icon={<FiDownload className="h-3.5 w-3.5" />}>
                    Download PDF
                  </Button>
                </li>
              ))}
            </ul>
          </section>

          {/* Tools */}
          <section className="border-b border-ink-200 py-16 sm:py-20">
            <SectionHeading
              eyebrow="Toolchain"
              title="Recommended development tools"
              description="Professional-grade tools and IDEs for embedded systems development."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <div key={tool.name} className="surface-interactive flex flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <IconTile icon={FiTool} />
                    <span className="font-mono text-xs text-ink-500">{tool.badge}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink-900">{tool.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{tool.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tool.features.map((feature) => (
                      <span key={feature} className="chip">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <Button variant="secondary" size="sm">
                      Get started
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick links */}
          <section className="pt-16 sm:pt-20">
            <SectionHeading
              eyebrow="Quick links"
              title="Additional resources"
              description="Quick access to commonly needed resources and documentation."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {quickLinks.map((group) => (
                <div key={group.title} className="surface p-5">
                  <div className="flex items-center gap-3">
                    <IconTile icon={group.icon} />
                    <div>
                      <h3 className="text-base font-semibold text-ink-900">{group.title}</h3>
                      <p className="text-sm text-ink-500">{group.subtitle}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-0.5 border-t border-ink-100 pt-3">
                    {group.items.map((item) => (
                      <Button
                        key={item}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between font-medium"
                        iconRight={<FiChevronRight className="h-4 w-4 text-ink-400" aria-hidden />}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </main>
    </>
  )
}

export default Resources
