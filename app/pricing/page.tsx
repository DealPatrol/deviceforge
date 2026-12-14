import Link from 'next/link'

export default function Pricing() {
  return (
    <div className="min-h-screen">
      <nav className="border-b border-ink/10 px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-serif text-2xl">DeviceForge</Link>
        <Link href="/dashboard" className="bg-brass text-paper px-4 py-2">Dashboard</Link>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="font-serif text-4xl text-center mb-4">Simple pricing that scales</h1>
        <p className="text-center text-ink/70 mb-12">Undercut DeviceFarm. Keep more margin. Ship revenue this week.</p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-ink/10 p-6">
            <h3 className="font-serif text-xl">Starter</h3>
            <div className="text-3xl my-4">$29<span className="text-lg">/mo</span></div>
            <ul className="text-sm space-y-2 text-ink/70 mb-6">
              <li>20 devices</li>
              <li>Your proxies</li>
              <li>Basic automations</li>
              <li>Team access</li>
            </ul>
            <Link href="/dashboard" className="block text-center border border-ink py-2 hover:bg-ink hover:text-paper">Start</Link>
          </div>
          <div className="border-2 border-brass p-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brass text-paper text-xs px-3 py-1">Most popular</div>
            <h3 className="font-serif text-xl">Pro</h3>
            <div className="text-3xl my-4">$79<span className="text-lg">/mo</span></div>
            <ul className="text-sm space-y-2 text-ink/70 mb-6">
              <li>100 devices</li>
              <li>AI automations</li>
              <li>Priority support</li>
              <li>Usage analytics</li>
            </ul>
            <Link href="/dashboard" className="block text-center bg-brass text-paper py-2">Start</Link>
          </div>
          <div className="border border-ink/10 p-6">
            <h3 className="font-serif text-xl">Enterprise</h3>
            <div className="text-3xl my-4">Custom</div>
            <ul className="text-sm space-y-2 text-ink/70 mb-6">
              <li>500+ devices</li>
              <li>Dedicated support</li>
              <li>White-label</li>
              <li>SLA</li>
            </ul>
            <Link href="/dashboard" className="block text-center border border-ink py-2 hover:bg-ink hover:text-paper">Contact</Link>
          </div>
        </div>
      </main>
    </div>
  )
}