import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { createServerClient } from '@/lib/supabase-server'
import { getBusinessId } from '@/lib/get-business-id'
import { addBooking, updateBookingStatus } from './actions'

export default async function CalendarPage() {
  const supabase = createServerClient()
  const businessId = await getBusinessId()
  const today = new Date().toISOString().slice(0, 10)

  const [{ data: bookings }, { data: services }] = await Promise.all([
    supabase.from('bookings').select('*').eq('business_id', businessId!).eq('booking_date', today).order('booking_time'),
    supabase.from('services').select('*').eq('business_id', businessId!).eq('is_active', true)
  ])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Calendar (Day View)</h1>
      <Card className="space-y-3">
        <h2 className="font-semibold">Add booking</h2>
        <form action={addBooking} className="grid gap-3 md:grid-cols-3">
          <Input name="customer_name" placeholder="Customer name" required />
          <Input name="customer_phone" placeholder="Phone" required />
          <Select name="service_id" required>
            <option value="">Select service</option>
            {services?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </Select>
          <Input type="date" name="booking_date" defaultValue={today} required />
          <Input type="time" name="booking_time" required />
          <Button type="submit">Create</Button>
        </form>
      </Card>
      <Card>
        <h2 className="mb-2 font-semibold">Bookings by time</h2>
        <ul className="space-y-3">
          {bookings?.map((b) => (
            <li key={b.id} className="rounded-md border p-3">
              <div className="flex items-center justify-between">
                <p>{b.booking_time} — {b.customer_name}</p>
                <Badge>{b.status}</Badge>
              </div>
              <form action={updateBookingStatus} className="mt-2 flex gap-2">
                <input type="hidden" name="id" value={b.id} />
                <Button name="status" value="completed" type="submit" className="bg-green-600">Mark completed</Button>
                <Button name="status" value="cancelled" type="submit" className="bg-red-600">Cancel</Button>
              </form>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
