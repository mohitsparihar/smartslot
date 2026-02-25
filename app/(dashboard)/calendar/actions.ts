'use server'

import { createActionClient } from '@/lib/supabase-server'
import { getBusinessId } from '@/lib/get-business-id'
import { revalidatePath } from 'next/cache'

export async function addBooking(formData: FormData) {
  const business_id = await getBusinessId()
  if (!business_id) return
  const supabase = createActionClient()

  const payload = {
    business_id,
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
    .eq('business_id', business_id)
    .eq('booking_date', payload.booking_date)
    .eq('booking_time', payload.booking_time)
    .maybeSingle()

  if (existing) return

  await supabase.from('bookings').insert(payload)
  revalidatePath('/calendar')
}

export async function updateBookingStatus(formData: FormData) {
  const supabase = createActionClient()
  await supabase
    .from('bookings')
    .update({ status: String(formData.get('status')) as 'booked' | 'completed' | 'cancelled' })
    .eq('id', String(formData.get('id')))

  revalidatePath('/calendar')
}
