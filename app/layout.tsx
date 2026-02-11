import React from "react"
import type { Metadata, Viewport } from 'next'
import { Outfit, Fira_Code } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { PersonalizationProvider } from '@/contexts/personalization-context'

import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
})

export const metadata: Metadata = {
  title: 'Weather Dashboard',
  description:
    'A personal weather dashboard with real-time forecasts, atmospheric details, and visual weather data for any city worldwide.',
}

export const viewport: Viewport = {
  themeColor: '#1a73e8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${firaCode.variable} font-sans antialiased min-h-screen bg-background text-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PersonalizationProvider>
            {children}
          </PersonalizationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
