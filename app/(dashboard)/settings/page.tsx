import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <Card className="space-y-2"><h2 className="font-semibold">Business Info</h2><Input placeholder="Business Name" /><Input placeholder="Phone" /><Input placeholder="Address" /></Card>
      <Card className="space-y-2"><h2 className="font-semibold">Working Hours</h2><Input placeholder="Mon-Fri: 9:00-18:00" /></Card>
      <Card className="space-y-2"><h2 className="font-semibold">Reminder Settings (UI only)</h2><Input placeholder="Send reminders 2 hours before" /></Card>
    </div>
  )
}
