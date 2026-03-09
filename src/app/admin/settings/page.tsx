import { DeliverySettings } from '@/components/admin'

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400">Configure delivery options and pricing</p>
      </div>

      <DeliverySettings />
    </div>
  )
}
