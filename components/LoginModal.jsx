'use client'

import { useState } from 'react'
import {
  FiMail, FiX, FiShield, FiCheckCircle, FiUser,
  FiArrowLeft, FiLoader, FiLock, FiEye, FiEyeOff, FiLogIn, FiAlertCircle
} from 'react-icons/fi'
import { LogoMark } from '@/components/Logo'
import { Button } from '@/components/ui/button'

const BRANCH_OPTIONS = [
  { value: '', label: 'Select your branch / field of interest' },
  { value: 'embedded-systems', label: 'Embedded Systems' },
  { value: 'iot', label: 'Internet of Things (IoT)' },
  { value: 'vlsi', label: 'VLSI Design' },
  { value: 'robotics', label: 'Robotics' },
  { value: 'fpga', label: 'FPGA / Digital Design' },
  { value: 'microcontrollers', label: 'Microcontrollers' },
  { value: 'electronics', label: 'Electronics & Communication' },
  { value: 'other', label: 'Other' },
]

/**
 * LoginModal — two-mode auth:
 *
 * SIGN-IN:  email + password → direct login via /api/auth/login (no OTP needed)
 * SIGN-UP:  name + email + password + college + branch → send OTP → verify OTP → account created
 */
export default function LoginModal({ isOpen, onClose, onLogin }) {
  const [mode, setMode] = useState('signin')   // 'signin' | 'signup'
  const [step, setStep] = useState('form')     // 'form' | 'otp'

  // Shared fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Signup-only fields
  const [name, setName] = useState('')
  const [college, setCollege] = useState('')
  const [branch, setBranch] = useState('')

  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const reset = () => {
    setStep('form')
    setEmail(''); setPassword(''); setShowPassword(false)
    setName(''); setCollege(''); setBranch('')
    setOtp(''); setLoading(false); setError('')
  }

  const switchMode = (m) => { setMode(m); reset() }
  const handleClose = () => { reset(); onClose() }

  // ── SIGN-IN: Direct login — no OTP ─────────────────────────────────────────
  const handleSignIn = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Invalid email or password.')
      onLogin(json.data)
      reset()
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // ── SIGN-UP STEP 1: Send OTP ────────────────────────────────────────────────
  const handleSendOtp = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) { setError('Please enter your full name.'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'signup',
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
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // ── SIGN-UP STEP 2: Verify OTP ─────────────────────────────────────────────
  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) { setError('Please enter the 6-digit code.'); return }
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
      onLogin(json.user)
      reset()
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setOtp(''); setError(''); setLoading(true)
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'signup',
          email: email.trim().toLowerCase(),
          password,
          name: name.trim(),
          college: college.trim(),
          branch,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Failed to resend OTP.')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'input'
  const labelCls = 'label'
  const iconCls = 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400'

  const errorBox = error ? (
    <div role="alert" className="flex items-start gap-2.5 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-red-200">
      <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{error}</span>
    </div>
  ) : null

  const passwordToggle = (
    <button type="button" onClick={() => setShowPassword(s => !s)} tabIndex={-1}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 transition-colors hover:text-ink-700">
      {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
    </button>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm animate-fade-in" onClick={handleClose} />

      {/* Modal */}
      <div className="relative flex max-h-[95vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card-hover animate-slide-up">

        {/* Close */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-900"
        >
          <FiX className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="shrink-0 px-6 pt-7 sm:px-8">
          <LogoMark className="mb-5 h-9 w-9" />
          <h2 className="text-xl font-semibold tracking-tight text-ink-900">
            {step === 'otp' ? 'Check your inbox' : mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            {step === 'otp'
              ? <>6-digit code sent to <span className="font-medium text-ink-900">{email}</span></>
              : mode === 'signin'
              ? 'Sign in to continue to Harvegen.'
              : 'Join the embedded systems community.'
            }
          </p>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">

          {/* ═══════════════════════════════════════════
              SIGN-IN FORM (direct login — no OTP)
              ═══════════════════════════════════════════ */}
          {mode === 'signin' && step === 'form' && (
            <form onSubmit={handleSignIn} className="space-y-4 px-6 pb-7 pt-6 sm:px-8">

              {/* Email */}
              <div>
                <label className={labelCls}>Email address</label>
                <div className="relative">
                  <FiMail className={iconCls} />
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com" required autoFocus
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={labelCls}>Password</label>
                <div className="relative">
                  <FiLock className={iconCls} />
                  <input
                    type={showPassword ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password" required minLength={6}
                    className={`${inputCls} pl-10 pr-11`}
                  />
                  {passwordToggle}
                </div>
              </div>

              {errorBox}

              <Button
                type="submit"
                size="lg"
                disabled={loading || !email.trim() || !password}
                className="w-full"
              >
                {loading
                  ? <FiLoader className="h-4 w-4 animate-spin" />
                  : <><FiLogIn className="h-4 w-4" /> Sign in</>
                }
              </Button>

              {/* Switch to Signup */}
              <p className="pt-1 text-center text-sm text-ink-500">
                Don&apos;t have an account?{' '}
                <button type="button" onClick={() => switchMode('signup')}
                  className="font-medium text-primary-600 transition-colors hover:text-primary-700">
                  Sign up
                </button>
              </p>
            </form>
          )}

          {/* ═══════════════════════════════════════════
              SIGN-UP FORM (OTP flow)
              ═══════════════════════════════════════════ */}
          {mode === 'signup' && step === 'form' && (
            <form onSubmit={handleSendOtp} className="space-y-4 px-6 pb-7 pt-5 sm:px-8">

              {/* Back to Sign In */}
              <button type="button" onClick={() => switchMode('signin')}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 transition-colors hover:text-ink-900">
                <FiArrowLeft className="h-3.5 w-3.5" /> Back to sign in
              </button>

              {/* Name */}
              <div>
                <label className={labelCls}>Full name</label>
                <div className="relative">
                  <FiUser className={iconCls} />
                  <input
                    type="text" value={name} onChange={e => setName(e.target.value)}
                    placeholder="Enter your full name" required autoFocus
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className={labelCls}>Email address</label>
                <div className="relative">
                  <FiMail className={iconCls} />
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com" required
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={labelCls}>
                  Password <span className="font-normal text-ink-400">(min 6 characters)</span>
                </label>
                <div className="relative">
                  <FiLock className={iconCls} />
                  <input
                    type={showPassword ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Create a password" required minLength={6}
                    className={`${inputCls} pl-10 pr-11`}
                  />
                  {passwordToggle}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* College */}
                <div>
                  <label className={labelCls}>College / org</label>
                  <input
                    type="text" value={college} onChange={e => setCollege(e.target.value)}
                    placeholder="e.g. IIT Hyderabad"
                    className={inputCls}
                  />
                </div>

                {/* Branch */}
                <div>
                  <label className={labelCls}>Field of interest</label>
                  <select value={branch} onChange={e => setBranch(e.target.value)}
                    className={`${inputCls} ${branch ? '' : 'text-ink-400'}`}>
                    {BRANCH_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value} className="text-ink-900">{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {errorBox}

              <Button
                type="submit"
                size="lg"
                disabled={loading || !email.trim() || !password || !name.trim()}
                className="w-full"
              >
                {loading
                  ? <FiLoader className="h-4 w-4 animate-spin" />
                  : <><FiShield className="h-4 w-4" /> Send verification code</>
                }
              </Button>

              <p className="pt-1 text-center text-sm text-ink-500">
                Already have an account?{' '}
                <button type="button" onClick={() => switchMode('signin')}
                  className="font-medium text-primary-600 transition-colors hover:text-primary-700">
                  Sign in
                </button>
              </p>
            </form>
          )}

          {/* ═══════════════════════════════════════════
              OTP VERIFICATION (signup only)
              ═══════════════════════════════════════════ */}
          {step === 'otp' && (
            <div className="space-y-5 px-6 pb-7 pt-5 sm:px-8">
              <button
                type="button"
                onClick={() => { setStep('form'); setError('') }}
                className="inline-flex items-center gap-1 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
              >
                <FiArrowLeft className="h-4 w-4" /> Back
              </button>

              <div className="flex items-center gap-3 rounded-lg border border-ink-200 bg-ink-50 px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 shadow-xs">
                  <FiMail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink-700">
                    Code sent to <span className="font-mono font-medium text-ink-900">{email}</span>
                  </p>
                  <p className="text-xs text-ink-500">Expires in 5 minutes · Check your spam folder</p>
                </div>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-4">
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

                {errorBox}

                <Button
                  type="submit"
                  size="lg"
                  disabled={otp.length !== 6 || loading}
                  className="w-full"
                >
                  {loading
                    ? <FiLoader className="h-4 w-4 animate-spin" />
                    : <><FiCheckCircle className="h-4 w-4" /> Verify &amp; create account</>
                  }
                </Button>

                <div className="text-center">
                  <button
                    type="button" onClick={handleResend} disabled={loading}
                    className="text-sm text-ink-500 transition-colors hover:text-ink-900 disabled:opacity-50"
                  >
                    Didn&apos;t receive it? <span className="font-medium text-primary-600">Resend code</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
