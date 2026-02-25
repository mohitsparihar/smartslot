import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { sendOtp, verifyOtp } from './actions'

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <Card className="space-y-4">
        <h1 className="text-2xl font-semibold">Phone OTP Login</h1>
        <form action={sendOtp} className="space-y-3">
          <Input name="phone" placeholder="+15551234567" required />
          <Button type="submit" className="w-full">Send OTP</Button>
        </form>
        <form action={verifyOtp} className="space-y-3 border-t pt-4">
          <Input name="phone" placeholder="Phone number" required />
          <Input name="token" placeholder="OTP code" required />
          <Input name="businessName" placeholder="Business name (first login)" />
          <Button type="submit" className="w-full">Verify & Continue</Button>
        </form>
      </Card>
    </main>
  )
}
