'use client'
import { useState } from 'react'
import { Plus, Play, Square, Settings } from 'lucide-react'

interface Device {
  id: string
  name: string
  status: 'running' | 'stopped'
  proxy: string
  model: string
}

export default function Dashboard() {
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'US-TikTok-01', status: 'running', proxy: 'US-Mobile-1', model: 'Pixel 7' },
    { id: '2', name: 'EU-IG-02', status: 'stopped', proxy: 'DE-ISP-2', model: 'Samsung S23' },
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
      proxy: 'none',
      model: 'Pixel 8'
    }])
  }

  return (
    <div className="min-h-screen bg-paper">
      <nav className="border-b border-ink/10 px-6 py-4 flex justify-between items-center">
        <div className="font-serif text-2xl">DeviceForge</div>
        <div className="text-sm text-ink/60">Farm Dashboard · 2 devices</div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-3xl">Your Devices</h1>
          <button onClick={addDevice} className="flex items-center gap-2 bg-brass text-paper px-4 py-2">
            <Plus className="w-4 h-4" /> Add Device
          </button>
        </div>

        <div className="grid gap-4">
          {devices.map(device => (
            <div key={device.id} className="border border-ink/10 p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{device.name}</div>
                <div className="text-sm text-ink/60">{device.model} · Proxy: {device.proxy}</div>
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
          <h2 className="font-serif text-xl mb-2">AI Automation</h2>
          <p className="text-ink/70 mb-4">Describe a task and DeviceForge will schedule it across selected devices.</p>
          <textarea className="w-full border border-ink/20 p-3 mb-3 bg-white" rows={3} placeholder="Post the latest video to TikTok on all US devices at 9am..." />
          <button className="bg-ink text-paper px-4 py-2">Run Automation</button>
        </div>
      </div>
    </div>
  )
}