'use client'
import { useState } from 'react'
import { Plus, Play, Square, Settings, Shield } from 'lucide-react'

interface Device {
  id: string
  name: string
  status: 'running' | 'stopped'
  proxy: string
  model: string
  fingerprint: string
  country: string
}

export default function Dashboard() {
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'US-TikTok-01', status: 'running', proxy: 'US-Mobile-sticky-1', model: 'Pixel 7', fingerprint: 'Unique IMEI + Android ID', country: 'US' },
    { id: '2', name: 'DE-IG-02', status: 'stopped', proxy: 'DE-ISP-sticky-2', model: 'Samsung S23', fingerprint: 'Unique IMEI + Android ID', country: 'DE' },
  ])

  const toggle = (id: string) => {
    setDevices(devices.map(d => d.id === id ? { ...d, status: d.status === 'running' ? 'stopped' : 'running' } : d))
  }

  const addDevice = () => {
    const id = (devices.length + 1).toString()
    setDevices([...devices, {
      id,
      name: `Device-${id}`,
      status: 'stopped',
      proxy: 'assign-sticky-proxy',
      model: 'Pixel 8',
      fingerprint: 'Auto-unique',
      country: 'US'
    }])
  }

  return (
    <div className="min-h-screen bg-paper">
      <nav className="border-b border-ink/10 px-6 py-4 flex justify-between items-center">
        <div className="font-serif text-2xl">DeviceForge</div>
        <div className="text-sm text-ink/60">Farm · Isolated fingerprints + sticky proxies</div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-3xl">Your Devices</h1>
          <button onClick={addDevice} className="flex items-center gap-2 bg-brass text-paper px-4 py-2">
            <Plus className="w-4 h-4" /> Add Isolated Device
          </button>
        </div>

        <div className="grid gap-4">
          {devices.map(device => (
            <div key={device.id} className="border border-ink/10 p-4 flex items-center justify-between">
              <div>
                <div className="font-medium flex items-center gap-2">
                  {device.name}
                  <Shield className="w-4 h-4 text-brass" title="Isolated" />
                </div>
                <div className="text-sm text-ink/60">
                  {device.model} · {device.country} · Proxy: {device.proxy}
                </div>
                <div className="text-xs text-ink/40 mt-1">{device.fingerprint}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm ${device.status === 'running' ? 'text-green-700' : 'text-ink/50'}`}>
                  {device.status}
                </span>
                <button onClick={() => toggle(device.id)} className="p-2 border border-ink/20 hover:bg-ink/5">
                  {device.status === 'running' ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button className="p-2 border border-ink/20 hover:bg-ink/5">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border border-ink/10 p-6">
          <h2 className="font-serif text-xl mb-2">AI Automation (Humanized)</h2>
          <p className="text-ink/70 mb-4">Tasks run with randomized delays, warm-up, and geo-matched behavior so devices stay under radar.</p>
          <textarea className="w-full border border-ink/20 p-3 mb-3 bg-white" rows={3} placeholder="Warm up US devices for 3 days then post daily TikTok at natural times..." />
          <button className="bg-ink text-paper px-4 py-2">Schedule Humanized Run</button>
        </div>
      </div>
    </div>
  )
}