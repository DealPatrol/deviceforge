import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DeviceForge - AI Cloud Phone Farm',
  description: 'Manage hundreds of isolated Android devices, proxies, and AI automations. Cheaper and smarter than DeviceFarm.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  )
}