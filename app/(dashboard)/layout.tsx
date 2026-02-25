import { redirect } from 'next/navigation'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { createServerClient } from '@/lib/supabase-server'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <main className="grid min-h-screen gap-4 p-4 md:grid-cols-[220px_1fr]">
      <DashboardSidebar />
      <div>{children}</div>
    </main>
  )
}
