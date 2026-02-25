import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { createPublicBooking } from '@/app/book/[businessSlug]/actions'

export function PublicBookingForm({ businessId, services }: { businessId: string; services: Array<{ id: string; name: string }> }) {
  return (
    <form action={createPublicBooking} className="space-y-3">
      <input type="hidden" name="business_id" value={businessId} />
      <Input name="customer_name" placeholder="Your name" required />
      <Input name="customer_phone" placeholder="Your phone" required />
      <Select name="service_id" required>
        <option value="">Select service</option>
        {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </Select>
      <Input type="date" name="booking_date" required />
      <Input type="time" name="booking_time" required />
      <Button className="w-full" type="submit">Book Appointment</Button>
    </form>
  )
}
