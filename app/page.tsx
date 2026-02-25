import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 p-6 md:p-10">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-bold">SmartSlot for Modern Salons</h1>
        <p className="text-slate-600">Manage bookings, services, and customers in one simple app.</p>
        <Link href="/login"><Button className="px-8 py-3 text-base">Login</Button></Link>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {['Online booking', 'Team scheduling', 'Customer management'].map((feature) => (
          <Card key={feature}><h3 className="font-semibold">{feature}</h3></Card>
        ))}
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <Card><h3 className="font-semibold">Starter</h3><p>$19/month</p></Card>
        <Card><h3 className="font-semibold">Growth</h3><p>$49/month</p></Card>
      </section>
    </main>
  )
}
