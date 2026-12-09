import { Inter, JetBrains_Mono } from 'next/font/google'
import Navbar from '../components/Navbar'
import BottomNav from '../components/BottomNav'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'
import { UserProvider } from '../context/UserContext'
import { ThemeProvider } from '../components/ThemeProvider'
import ThemeController from '../components/ThemeController'
import '../styles/globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Harvegen — Learn embedded systems by building',
    template: '%s · Harvegen',
  },
  description:
    'Hands-on embedded systems learning: tutorials, real projects and an in-browser STM32 simulator for microcontrollers, IoT and RTOS.',
  openGraph: {
    title: 'Harvegen — Learn embedded systems by building',
    description:
      'Hands-on embedded systems learning: tutorials, real projects and an in-browser STM32 simulator.',
    siteName: 'Harvegen',
    type: 'website',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans antialiased bg-white dark:bg-ink-950 text-ink-900 dark:text-ink-200 min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
          <UserProvider>
            <ThemeController />
            <a
              href="#main-scroll-container"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-card-hover"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-scroll-container" className="flex-1 min-h-0 relative">
              {children}
              <Footer />
            </main>
            <BottomNav />
            <BackToTop />
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
