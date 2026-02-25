import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { createServerClient } from '@/lib/supabase-server'
import { getBusinessId } from '@/lib/get-business-id'

export default async function DashboardPage() {
  const supabase = createServerClient()
  const businessId = await getBusinessId()
  const today = new Date().toISOString().slice(0, 10)

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .eq('business_id', businessId!)
    .eq('booking_date', today)

  const total = bookings?.length ?? 0
  const completed = bookings?.filter((b) => b.status === 'completed').length ?? 0
  const cancelled = bookings?.filter((b) => b.status === 'cancelled').length ?? 0

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>Total today: {total}</Card>
        <Card>Completed: {completed}</Card>
        <Card>Cancelled: {cancelled}</Card>
      </div>
      <Link href="/calendar"><Button>Quick add booking</Button></Link>
      <Card>
        <h2 className="mb-2 font-semibold">Today's bookings</h2>
        <ul className="space-y-2">
          {bookings?.map((b) => <li key={b.id}>{b.booking_time} - {b.customer_name} ({b.status})</li>)}
        </ul>
      </Card>
    </div>
  )
}
