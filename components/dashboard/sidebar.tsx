import Link from 'next/link'
import { Sheet } from '@/components/ui/sheet'

const links = [
  ['Dashboard', '/dashboard'],
  ['Calendar', '/calendar'],
  ['Services', '/services'],
  ['Customers', '/customers'],
  ['Settings', '/settings']
]

export function DashboardSidebar() {
  return (
    <Sheet>
      <nav className="space-y-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="block rounded-md px-3 py-2 hover:bg-slate-100">{label}</Link>
        ))}
      </nav>
    </Sheet>
  )
}
