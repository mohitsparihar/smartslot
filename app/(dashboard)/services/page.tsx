import { Table, Th, Td } from '@/components/ui/table'
import { Card } from '@/components/ui/card'
import { createServerClient } from '@/lib/supabase-server'
import { getBusinessId } from '@/lib/get-business-id'

export default async function ServicesPage() {
  const supabase = createServerClient()
  const businessId = await getBusinessId()
  const { data: services } = await supabase.from('services').select('*').eq('business_id', businessId!).order('created_at')

  return (
    <Card>
      <h1 className="mb-3 text-2xl font-semibold">Services</h1>
      <Table>
        <thead><tr><Th>Name</Th><Th>Duration</Th><Th>Price</Th><Th>Active</Th></tr></thead>
        <tbody>
          {services?.map((s) => (
            <tr key={s.id}><Td>{s.name}</Td><Td>{s.duration_minutes} min</Td><Td>${s.price}</Td><Td>{s.is_active ? 'Yes' : 'No'}</Td></tr>
          ))}
        </tbody>
      </Table>
    </Card>
  )
}
