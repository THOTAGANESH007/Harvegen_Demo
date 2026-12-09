'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/context/UserContext'
import { LogoMark } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import {
  FiMail, FiShield, FiCheckCircle, FiUser,
  FiArrowLeft, FiLoader, FiCpu, FiAlertCircle,
  FiBookOpen, FiLayers, FiLock, FiEye, FiEyeOff
} from 'react-icons/fi'

const BRANCH_OPTIONS = [
  { value: '', label: 'Branch / Field of interest (optional)' },
  { value: 'embedded-systems', label: 'Embedded Systems' },
  { value: 'iot', label: 'Internet of Things (IoT)' },
  { value: 'vlsi', label: 'VLSI Design' },
  { value: 'robotics', label: 'Robotics' },
  { value: 'fpga', label: 'FPGA / Digital Design' },
  { value: 'microcontrollers', label: 'Microcontrollers' },
  { value: 'electronics', label: 'Electronics & Communication' },
  { value: 'other', label: 'Other' },
]

const FEATURES = [
  { icon: FiCpu,      title: 'MCU Projects',    desc: 'Full source code for STM32, LPC1768, Arduino & more' },
  { icon: FiBookOpen, title: 'Deep Tutorials',  desc: 'Register-level to RTOS — all in one place' },
  { icon: FiLayers,   title: 'Track Progress',  desc: 'Bookmark tutorials, log completions, earn badges' },
]

export default function AuthPage() {
  const router = useRouter()
  const { login } = useUser()

  const [mode, setMode] = useState('signin')  // 'signin' | 'signup'
  const [step, setStep] = useState('form')    // 'form' | 'otp'

  // Shared fields
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)

  // Signup-only
  const [name, setName]       = useState('')
  const [college, setCollege] = useState('')
  const [branch, setBranch]   = useState('')

  const [otp, setOtp]         = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const resetForm = () => {
    setStep('form')
    setEmail(''); setPassword(''); setShowPw(false)
    setName(''); setCollege(''); setBranch('')
    setOtp(''); setError(''); setLoading(false)
  }

  const switchMode = (m) => { setMode(m); resetForm() }

  // ── Send OTP ──────────────────────────────────────────────────────────────
  const sendOTP = async () => {
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          email: email.trim().toLowerCase(),
          password,
          name: name.trim(),
          college: college.trim(),
          branch,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Failed to send OTP.')
      setStep('otp')
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (mode === 'signup' && !name.trim()) { setError('Please enter your name.'); return }
    await sendOTP()
  }

  // ── Verify OTP ────────────────────────────────────────────────────────────
  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) { setError('Please enter the complete 6-digit code.'); return }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), otp }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Invalid OTP.')
      login(json.user)
      router.push('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'input'
  const labelCls = 'label'
  const iconCls = 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400'

  return (
    <div className="flex min-h-screen bg-white pt-16">

      {/* ── Left: auth form ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center overflow-y-auto px-4 py-12 sm:px-10">
        <div className="w-full max-w-[420px]">

          <Link href="/" aria-label="Harvegen home" className="mb-8 inline-flex">
            <LogoMark className="h-10 w-10" />
          </Link>

          {/* Back button on OTP step */}
          {step === 'otp' && (
            <button
              type="button"
              onClick={() => { setStep('form'); setError('') }}
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
            >
              <FiArrowLeft className="h-4 w-4" /> Back
            </button>
          )}

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {step === 'form'
                ? (mode === 'signin' ? 'Welcome back' : 'Create your account')
                : 'Check your inbox'
              }
            </h1>
            <p className="mt-2 text-sm text-ink-500">
              {step === 'form'
                ? (mode === 'signin'
                  ? 'Enter your credentials to receive a sign-in code.'
                  : 'Fill in your details to get started with Harvegen.')
                : <>We sent a 6-digit code to <span className="font-medium text-ink-900">{email}</span></>
              }
            </p>
          </div>

          {/* Segmented mode switch */}
          {step === 'form' && (
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-lg border border-ink-200 bg-ink-50 p-1" role="tablist">
              {['signin', 'signup'].map(m => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={`h-8 rounded-md text-sm font-medium transition-colors ${
                    mode === m
                      ? 'bg-white text-ink-900 shadow-xs ring-1 ring-ink-200'
                      : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {m === 'signin' ? 'Sign in' : 'Sign up'}
                </button>
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <div role="alert" className="mb-5 flex items-start gap-2.5 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-red-200">
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* ── FORM STEP ─────────────────────────────────────────────── */}
          {step === 'form' && (
            <form onSubmit={handleFormSubmit} className="space-y-4">

              {/* Name (signup) */}
              {mode === 'signup' && (
                <div>
                  <label className={labelCls}>Full name</label>
                  <div className="relative">
                    <FiUser className={iconCls} />
                    <input
                      type="text" value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Your full name"
                      required autoFocus
                      className={`${inputCls} pl-10`}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className={labelCls}>Email address</label>
                <div className="relative">
                  <FiMail className={iconCls} />
                  <input
                    type="email" value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required autoFocus={mode === 'signin'}
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={labelCls}>
                  Password{' '}
                  {mode === 'signup' && <span className="font-normal text-ink-400">(min 6 characters)</span>}
                </label>
                <div className="relative">
                  <FiLock className={iconCls} />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder={mode === 'signin' ? 'Your password' : 'Create a strong password'}
                    required minLength={6}
                    className={`${inputCls} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(s => !s)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 transition-colors hover:text-ink-700"
                    tabIndex={-1}
                  >
                    {showPw ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* College (signup) */}
              {mode === 'signup' && (
                <div>
                  <label className={labelCls}>College / organization <span className="font-normal text-ink-400">(optional)</span></label>
                  <input
                    type="text" value={college}
                    onChange={e => setCollege(e.target.value)}
                    placeholder="e.g. IIT Hyderabad, BITS Pilani"
                    className={inputCls}
                  />
                </div>
              )}

              {/* Branch (signup) */}
              {mode === 'signup' && (
                <div>
                  <label className={labelCls}>Branch / field of interest</label>
                  <select
                    value={branch}
                    onChange={e => setBranch(e.target.value)}
                    className={`${inputCls} ${branch ? '' : 'text-ink-400'}`}
                  >
                    {BRANCH_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value} className="text-ink-900">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={loading || !email.trim() || !password}
                className="mt-2 w-full"
              >
                {loading
                  ? <FiLoader className="h-4 w-4 animate-spin" />
                  : <><FiShield className="h-4 w-4" /> {mode === 'signin' ? 'Send code to sign in' : 'Send code to sign up'}</>
                }
              </Button>

              <p className="text-center text-xs text-ink-400">
                By continuing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          )}

          {/* ── OTP STEP ──────────────────────────────────────────────── */}
          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-5">
              <div className="flex items-center gap-3 rounded-lg border border-ink-200 bg-ink-50 px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 shadow-xs">
                  <FiMail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink-700">
                    Code sent to <span className="font-mono font-medium text-ink-900">{email}</span>
                  </p>
                  <p className="text-xs text-ink-500">Expires in 5 minutes</p>
                </div>
              </div>

              <div>
                <label className={labelCls}>Verification code</label>
                <input
                  type="text" inputMode="numeric" autoComplete="one-time-code"
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  maxLength={6} autoFocus
                  className={`${inputCls} h-14 text-center font-mono text-2xl tracking-[0.5em] placeholder:text-ink-300`}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={otp.length !== 6 || loading}
                className="w-full"
              >
                {loading
                  ? <FiLoader className="h-4 w-4 animate-spin" />
                  : <><FiCheckCircle className="h-4 w-4" /> Verify &amp; {mode === 'signup' ? 'create account' : 'sign in'}</>
                }
              </Button>

              <button
                type="button"
                onClick={() => { setOtp(''); sendOTP() }}
                disabled={loading}
                className="w-full text-center text-sm text-ink-500 transition-colors hover:text-ink-900 disabled:opacity-50"
              >
                Didn&apos;t receive it? <span className="font-medium text-primary-600">Resend code</span>
              </button>
            </form>
          )}

          {/* Switch mode link */}
          <p className="mt-8 text-center text-sm text-ink-500">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              className="font-medium text-primary-600 transition-colors hover:text-primary-700"
            >
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>

          <p className="mt-3 text-center">
            <Link href="/" className="text-sm text-ink-400 transition-colors hover:text-ink-700">
              ← Back to Harvegen
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right: value-prop panel (desktop) ────────────────────────────────── */}
      <aside className="relative isolate hidden w-[46%] max-w-[640px] shrink-0 flex-col justify-between overflow-hidden border-l border-ink-800 bg-ink-950 p-12 lg:flex xl:p-16">
        <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-radial" />

        <div className="flex items-center gap-2.5">
          <LogoMark inverted className="h-7 w-7" />
          <span className="text-[17px] font-semibold tracking-tight text-white">Harvegen</span>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary-400">Embedded systems, end to end</p>
          <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight text-white">
            Learn embedded systems faster.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-400">
            Join engineers mastering microcontrollers, IoT, and real-time systems — for free.
          </p>

          <ul className="mt-10 space-y-5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Icon className="h-4 w-4 text-ink-200" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{title}</p>
                  <p className="mt-0.5 text-sm text-ink-400">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-ink-500">© {new Date().getFullYear()} Harvegen · All rights reserved</p>
      </aside>
    </div>
  )
}
