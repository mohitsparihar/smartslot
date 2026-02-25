import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { createServerClient } from '@/lib/supabase-server'
import { PublicBookingForm } from '@/components/booking/public-booking-form'

export default async function PublicBookingPage({ params }: { params: { businessSlug: string } }) {
  const supabase = createServerClient()

  const { data: business } = await supabase
    .from('businesses')
    .select('id,name')
    .eq('slug', params.businessSlug)
    .maybeSingle()

  if (!business) notFound()

  const { data: services } = await supabase
    .from('services')
    .select('id,name')
    .eq('business_id', business.id)
    .eq('is_active', true)

  return (
    <main className="mx-auto max-w-lg p-6">
      <Card className="space-y-3">
        <h1 className="text-2xl font-semibold">Book with {business.name}</h1>
        <p className="text-sm text-slate-600">Choose a service and time slot.</p>
        <PublicBookingForm businessId={business.id} services={services ?? []} />
      </Card>
    </main>
  )
}
