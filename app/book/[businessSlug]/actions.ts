'use server'

import { createActionClient } from '@/lib/supabase-server'

export async function createPublicBooking(formData: FormData) {
  const supabase = createActionClient()

  const booking = {
    business_id: String(formData.get('business_id')),
    service_id: String(formData.get('service_id')),
    customer_name: String(formData.get('customer_name')),
    customer_phone: String(formData.get('customer_phone')),
    booking_date: String(formData.get('booking_date')),
    booking_time: String(formData.get('booking_time')),
    status: 'booked' as const
  }

  const { data: existing } = await supabase
    .from('bookings')
    .select('id')
    .eq('business_id', booking.business_id)
    .eq('booking_date', booking.booking_date)
    .eq('booking_time', booking.booking_time)
    .eq('status', 'booked')
    .maybeSingle()

  if (existing) return { error: 'This slot is already taken.' }

  const { error } = await supabase.from('bookings').insert(booking)
  if (error) return { error: error.message }

  const { data: customer } = await supabase
    .from('customers')
    .select('id,total_visits')
    .eq('business_id', booking.business_id)
    .eq('phone', booking.customer_phone)
    .maybeSingle()

  if (!customer) {
    await supabase.from('customers').insert({
      business_id: booking.business_id,
      name: booking.customer_name,
      phone: booking.customer_phone,
      total_visits: 1
    })
  } else {
    await supabase.from('customers').update({ total_visits: customer.total_visits + 1 }).eq('id', customer.id)
  }

  return { success: true }
}
