'use client'

import { useState } from 'react'
import { FiZap, FiSettings, FiBookOpen, FiMail, FiGithub, FiTwitter, FiSend, FiArrowRight } from 'react-icons/fi'
import { Button } from './ui/button'
import { Container, PageHeader, SectionHeading } from './ui/page'

const values = [
  {
    icon: FiZap,
    title: 'Build real things',
    desc: 'Every tutorial is tied to a working project. Every line of code has a purpose. Every schematic can be soldered.',
  },
  {
    icon: FiSettings,
    title: 'Technically rigorous',
    desc: 'Register-level detail, real datasheets, and production-grade practices — not just Hello World.',
  },
  {
    icon: FiBookOpen,
    title: 'Free & open, forever',
    desc: 'An accessible, practical, open-source embedded systems learning resource — completely free.',
  },
]

const team = [
  { name: 'Arjun Reddy', role: 'Founder & Lead Developer', bio: '5+ years firmware development. Former automotive ECU developer passionate about bare-metal programming and RTOS.', initials: 'AR', image: '/vlsi1.jpeg' },
  { name: 'Sneha Nair', role: 'IoT Specialist & Technical Writer', bio: 'IoT architect specialising in MQTT, cloud integration, and sensor networks.', initials: 'SN', image: '/iot2.jpg' },
  { name: 'Karthik Patel', role: 'Hardware & PCB Designer', bio: 'PCB design expert. Creates all circuit schematics and hardware reference designs.', initials: 'KP', image: '/vlsi 2.jpeg' },
]

const contacts = [
  { icon: FiMail, label: 'Email', val: 'hello@ephub.dev' },
  { icon: FiGithub, label: 'GitHub', val: 'github.com/embedded-projects-hub' },
  { icon: FiTwitter, label: 'Twitter / X', val: '@ephubdev' },
]

function IconTile({ icon: Icon }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700 shadow-xs">
      <Icon className="h-5 w-5" aria-hidden />
    </div>
  )
}

function About() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      // Send contact form via API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        // Toast helper
        const toast = (msg, type = 'info') => {
          let el = document.getElementById('toast')
          if (!el) {
            el = document.createElement('div')
            el.id = 'toast'
            document.body.appendChild(el)
          }
          const icons = { info: '', success: '', warn: '', error: '' }
          el.innerHTML = `${icons[type] || icons.info} <span>${msg}</span>`
          el.classList.add('show')
          clearTimeout(el._t)
          el._t = setTimeout(() => el.classList.remove('show'), 3200)
        }

        toast("Message sent! We'll reply soon.", 'success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        throw new Error(result.error || 'Failed to send message')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your message. Please try again.')
    }
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        eyebrow="Our story"
        title="Built for engineers, by engineers"
        description="Harvegen started as a personal notebook of MCU code — and grew into an open-source learning platform used by students and developers worldwide."
      />

      <main className="bg-white">
        {/* Mission */}
        <section className="py-16 sm:py-24">
          <Container>
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="eyebrow mb-3">Mission</p>
                <h2 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Why we built this</h2>
                <p className="mt-6 text-base leading-relaxed text-ink-600">
                  We believe the best way to learn embedded systems is to <strong className="font-semibold text-ink-900">build real things</strong>.
                  Every tutorial on Harvegen is tied to a working project. Every line of code has a purpose. Every schematic can be soldered.
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  Our goal is to create the most <strong className="font-semibold text-ink-900">technically rigorous</strong>, accessible, and
                  practical open-source embedded systems learning resource on the internet — completely free, forever.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/projects" size="lg" iconRight={<FiArrowRight className="h-4 w-4" aria-hidden />}>
                    Browse projects
                  </Button>
                  <Button href="/tutorials" variant="secondary" size="lg">
                    Start learning
                  </Button>
                </div>
              </div>

              <figure className="surface relative overflow-hidden p-8 sm:p-10">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots mask-radial opacity-60" />
                <blockquote className="relative border-l-2 border-primary-600 pl-5 text-lg leading-relaxed text-ink-700">
                  &ldquo;There were plenty of Hello World tutorials for microcontrollers, but almost no{' '}
                  <span className="font-medium text-ink-900">practical, project-based resources</span> that bridge the gap between coursework and
                  real-world firmware development.&rdquo;
                </blockquote>
                <figcaption className="relative mt-6 text-sm text-ink-500">— The Harvegen team</figcaption>
              </figure>
            </div>

            {/* Values */}
            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v) => (
                <div key={v.title} className="surface p-6">
                  <IconTile icon={v.icon} />
                  <h3 className="mt-4 text-base font-semibold text-ink-900">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{v.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Team */}
        <section className="border-y border-ink-200 bg-ink-50/60 py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="Team"
              title="The people behind Harvegen"
              description="Meet the engineers and educators building the future of embedded systems learning."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <div key={member.name} className="surface-interactive p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-ink-200 bg-ink-100">
                      <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-ink-900">{member.name}</h3>
                      <p className="text-sm text-ink-500">{member.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-600">{member.bio}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2">
                <p className="eyebrow mb-3">Contact</p>
                <h2 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Get in touch</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  Have a project to contribute? Found an error in a tutorial? Want to collaborate or sponsor Harvegen? We&apos;d love to hear from
                  you.
                </p>
                <dl className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
                  {contacts.map((item) => (
                    <div key={item.label} className="flex items-center gap-4 py-4">
                      <IconTile icon={item.icon} />
                      <div className="min-w-0">
                        <dt className="text-xs font-medium text-ink-500">{item.label}</dt>
                        <dd className="truncate font-mono text-sm text-ink-900">{item.val}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <form className="surface p-6 sm:p-8 lg:col-span-3" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-subject" className="label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Project contribution / Bug report / Collaboration"
                      value={formData.subject}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell us what's on your mind…"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="input resize-none"
                    />
                  </div>
                </div>
                <div className="mt-6 flex flex-col-reverse gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-ink-500">We usually reply within a few days.</p>
                  <Button type="submit" icon={<FiSend className="h-4 w-4" aria-hidden />}>
                    Send message
                  </Button>
                </div>
              </form>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}

export default About
