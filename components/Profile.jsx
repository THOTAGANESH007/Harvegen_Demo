'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  FiUser,
  FiCalendar,
  FiAward,
  FiBook,
  FiZap,
  FiCpu,
  FiCheckCircle,
  FiCheck,
  FiClock,
  FiDownload,
  FiTrendingUp,
  FiTarget,
  FiStar,
  FiArrowRight,
  FiCamera,
  FiLock,
} from 'react-icons/fi'
import { useUser } from '../context/UserContext'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Container, Breadcrumbs, Stat } from './ui/page'

function Panel({ icon: Icon, title, description, action, children, className = '' }) {
  return (
    <section className={`surface overflow-hidden ${className}`}>
      <div className="flex items-start justify-between gap-4 border-b border-ink-100 px-5 py-4">
        <div className="flex items-start gap-3">
          {Icon && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700">
              <Icon className="h-4 w-4" aria-hidden />
            </div>
          )}
          <div>
            <h2 className="text-base font-semibold text-ink-900">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-ink-500">{description}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

const activityMeta = {
  tutorial: { icon: FiBook, label: 'Tutorial', variant: 'info' },
  project: { icon: FiZap, label: 'Project', variant: 'brand' },
  resource: { icon: FiDownload, label: 'Resource', variant: 'default' },
}

function Profile() {
  const { user, updateUser } = useUser()
  const fileInputRef = useRef(null)
  const [isUploading, setIsUploading] = useState(false)

  const [userStats, setUserStats] = useState({
    name: user?.name || 'Embedded Engineer',
    email: user?.email || 'engineer@example.com',
    joinDate: 'January 2024',
    completedProjects: 12,
    tutorialsCompleted: 8,
    totalLearningTime: '45 hours',
    currentStreak: 7,
    level: 'Intermediate',
    badges: 15,
    avatar: user?.avatar || null
  })

  // Update userStats when user context changes
  useEffect(() => {
    if (user) {
      setUserStats(prev => ({
        ...prev,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }))
    }
  }, [user])

  // Handle photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setIsUploading(true)
      const reader = new FileReader()
      reader.onloadend = () => {
        updateUser({ avatar: reader.result })
        setIsUploading(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const [progressData, setProgressData] = useState([
    { category: 'STM32', progress: 75, total: 100, color: 'from-blue-400 to-blue-600', icon: FiCpu },
    { category: 'Arduino', progress: 90, total: 100, color: 'from-green-400 to-green-600', icon: FiZap },
    { category: 'FreeRTOS', progress: 45, total: 100, color: 'from-purple-400 to-purple-600', icon: FiTrendingUp },
    { category: 'IoT', progress: 60, total: 100, color: 'from-emerald-400 to-emerald-600', icon: FiTarget }
  ])

  const [recentActivity, setRecentActivity] = useState([
    { action: 'Completed', item: 'GPIO: Input, Output & EXTI Interrupts', time: '2 hours ago', type: 'tutorial' },
    { action: 'Started', item: 'Smart Irrigation System', time: '1 day ago', type: 'project' },
    { action: 'Downloaded', item: 'STM32 Schematics Pack', time: '3 days ago', type: 'resource' },
    { action: 'Completed', item: 'UART: From Config to Circular Buffers', time: '1 week ago', type: 'tutorial' }
  ])

  const [achievements, setAchievements] = useState([
    { title: 'First Steps', desc: 'Complete your first tutorial', earned: true, icon: FiBook, color: 'from-green-400 to-green-600' },
    { title: 'Project Builder', desc: 'Complete 5 projects', earned: true, icon: FiZap, color: 'from-blue-400 to-blue-600' },
    { title: 'MCU Master', desc: 'Learn 3 different microcontrollers', earned: false, icon: FiCpu, color: 'from-gray-400 to-gray-600' },
    { title: 'Week Streak', desc: 'Learn for 7 consecutive days', earned: true, icon: FiCalendar, color: 'from-orange-400 to-orange-600' },
    { title: 'Resource Collector', desc: 'Download 10 resources', earned: false, icon: FiDownload, color: 'from-gray-400 to-gray-600' }
  ])

  const earnedCount = achievements.filter((a) => a.earned).length

  return (
    <div className="min-h-screen bg-ink-50/60 pb-24 pt-24 md:pb-16 md:pt-28">
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Profile' }]} className="mb-6" />

        {/* Profile header card */}
        <div className="surface overflow-hidden">
          <div aria-hidden className="h-20 border-b border-ink-100 bg-ink-50 bg-grid mask-fade-b sm:h-24" />
          <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              {/* Avatar with edit button */}
              <div className="relative -mt-10 w-fit sm:-mt-12">
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-ink-100 shadow-card sm:h-24 sm:w-24">
                  {userStats.avatar ? (
                    <img src={userStats.avatar} alt="Profile" className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <FiUser className="h-9 w-9 text-ink-400 sm:h-10 sm:w-10" />
                  )}
                  {isUploading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-ink-950/50">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Change profile photo"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-xs transition-colors hover:bg-ink-50 hover:text-ink-900"
                >
                  <FiCamera className="h-4 w-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>

              {/* User info */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="truncate text-2xl font-semibold tracking-tight text-ink-900">{userStats.name}</h1>
                  <Badge variant="brand">
                    <FiStar className="h-3 w-3" aria-hidden />
                    {userStats.level}
                  </Badge>
                  {user?.role && <Badge variant="secondary">{user.role}</Badge>}
                </div>
                <p className="mt-1 truncate text-sm text-ink-600">{userStats.email}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500">
                  <span className="inline-flex items-center gap-1.5">
                    <FiCalendar className="h-3.5 w-3.5" aria-hidden />
                    Joined {userStats.joinDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiAward className="h-3.5 w-3.5" aria-hidden />
                    {userStats.badges} badges
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                icon={<FiCamera className="h-3.5 w-3.5" aria-hidden />}
              >
                {isUploading ? 'Uploading…' : 'Change photo'}
              </Button>
              <Button href="/tutorials" size="sm" icon={<FiBook className="h-3.5 w-3.5" aria-hidden />}>
                Continue learning
              </Button>
            </div>
          </div>
        </div>

        {/* Stats overview */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <Stat value={userStats.completedProjects} label="Projects completed" className="shadow-card" />
          <Stat value={userStats.tutorialsCompleted} label="Tutorials completed" className="shadow-card" />
          <Stat value={userStats.totalLearningTime} label="Learning time" className="shadow-card" />
          <Stat value={`${userStats.currentStreak} days`} label="Current streak" className="shadow-card" />
        </div>

        {/* Main content */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Learning progress */}
            <Panel icon={FiTrendingUp} title="Learning progress" description="Track your progress across different embedded systems topics">
              <ul className="divide-y divide-ink-100">
                {progressData.map((item) => (
                  <li key={item.category} className="px-5 py-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <item.icon className="h-4 w-4 text-ink-500" aria-hidden />
                        <span className="text-sm font-medium text-ink-900">{item.category}</span>
                      </div>
                      <span className="font-mono text-xs text-ink-500 tabular-nums">
                        {item.progress}/{item.total}
                      </span>
                    </div>
                    <div
                      className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100"
                      role="progressbar"
                      aria-label={`${item.category} progress`}
                      aria-valuenow={item.progress}
                      aria-valuemin={0}
                      aria-valuemax={item.total}
                    >
                      <div
                        className="h-full rounded-full bg-primary-600 transition-all duration-1000"
                        style={{ width: `${(item.progress / item.total) * 100}%` }}
                      ></div>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>

            {/* Recent activity */}
            <Panel icon={FiClock} title="Recent activity" description="Your latest learning milestones">
              <ul className="divide-y divide-ink-100">
                {recentActivity.map((activity, index) => {
                  const meta = activityMeta[activity.type] || activityMeta.resource
                  return (
                    <li key={index} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600">
                          <meta.icon className="h-4 w-4" aria-hidden />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm text-ink-900">
                            <span className="text-ink-500">{activity.action}</span> <span className="font-medium">{activity.item}</span>
                          </p>
                          <p className="text-xs text-ink-500">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Badge variant={meta.variant} className="hidden sm:inline-flex">
                          {meta.label}
                        </Badge>
                        {activity.type === 'tutorial' && <FiCheckCircle className="h-4 w-4 text-emerald-600" aria-label="Completed" />}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Panel>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Panel
              icon={FiAward}
              title="Achievements"
              description="Unlock milestones as you learn"
              action={
                <span className="shrink-0 font-mono text-xs text-ink-500 tabular-nums">
                  {earnedCount}/{achievements.length}
                </span>
              }
            >
              <ul className="divide-y divide-ink-100">
                {achievements.map((achievement) => (
                  <li key={achievement.title} className={`flex items-center gap-3 px-5 py-3 ${achievement.earned ? '' : 'opacity-70'}`}>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        achievement.earned ? 'border-primary-200 bg-primary-50 text-primary-700' : 'border-ink-200 bg-ink-50 text-ink-400'
                      }`}
                    >
                      <achievement.icon className="h-4 w-4" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-ink-900">{achievement.title}</h3>
                      <p className="truncate text-xs text-ink-500">{achievement.desc}</p>
                    </div>
                    {achievement.earned ? (
                      <Badge variant="success" className="shrink-0">
                        <FiCheck className="h-3 w-3" aria-hidden />
                        Earned
                      </Badge>
                    ) : (
                      <FiLock className="h-4 w-4 shrink-0 text-ink-300" aria-label="Locked" />
                    )}
                  </li>
                ))}
              </ul>
            </Panel>

            {/* Quick actions */}
            <Panel icon={FiTarget} title="Quick actions">
              <div className="space-y-1 p-2">
                {[
                  { href: '/tutorials', label: 'Continue learning', icon: FiBook },
                  { href: '/projects', label: 'View projects', icon: FiZap },
                  { href: '/resources', label: 'Download resources', icon: FiDownload },
                ].map((a) => (
                  <Link
                    key={a.href}
                    href={a.href}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-50 hover:text-ink-900"
                  >
                    <a.icon className="h-4 w-4 text-ink-500 group-hover:text-ink-700" aria-hidden />
                    {a.label}
                    <FiArrowRight className="ml-auto h-4 w-4 text-ink-300 group-hover:text-ink-500" aria-hidden />
                  </Link>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Profile
