import Link from 'next/link'
import { Smartphone, Zap, Shield, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      <nav className="border-b border-ink/10 px-6 py-4 flex justify-between items-center">
        <div className="font-serif text-2xl tracking-tight">DeviceForge</div>
        <div className="space-x-6">
          <Link href="/dashboard" className="hover:text-brass">Dashboard</Link>
          <Link href="/pricing" className="hover:text-brass">Pricing</Link>
          <Link href="/dashboard" className="bg-brass text-paper px-4 py-2 rounded-sm hover:opacity-90">Start Free</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl tracking-tight mb-6">
            Cloud Phone Farm.<br />AI-Powered. Yours.
          </h1>
          <p className="text-xl text-ink/70 max-w-2xl mx-auto mb-8">
            Run hundreds of isolated Android devices from your browser. Unique identities, your proxies, AI automations. One-up DeviceFarm at a lower price.
          </p>
          <Link href="/dashboard" className="inline-block bg-ink text-paper px-8 py-4 text-lg hover:bg-brass transition">
            Launch Your Farm →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="border border-ink/10 p-6">
            <Smartphone className="w-8 h-8 text-brass mb-4" />
            <h3 className="font-serif text-xl mb-2">Isolated Devices</h3>
            <p className="text-ink/70">Each phone has its own IMEI, Android ID, and proxy. No shared fingerprints.</p>
          </div>
          <div className="border border-ink/10 p-6">
            <Zap className="w-8 h-8 text-brass mb-4" />
            <h3 className="font-serif text-xl mb-2">AI Automations</h3>
            <p className="text-ink/70">Describe tasks in plain English. AI builds and runs workflows across your farm.</p>
          </div>
          <div className="border border-ink/10 p-6">
            <Shield className="w-8 h-8 text-brass mb-4" />
            <h3 className="font-serif text-xl mb-2">Your Proxies</h3>
            <p className="text-ink/70">Bring your own mobile/ISP proxies. One device, one IP. Full control.</p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="font-serif text-3xl mb-4">Start making money today</h2>
          <p className="text-ink/70 mb-6">Agencies and growth teams are already scaling with cloud farms. Undercut the market and close deals in week one.</p>
          <Link href="/pricing" className="text-brass underline">See pricing →</Link>
        </div>
      </main>

      <footer className="border-t border-ink/10 px-6 py-8 text-center text-sm text-ink/50">
        DeviceForge · Built for operators who ship daily revenue.
      </footer>
    </div>
  )
}