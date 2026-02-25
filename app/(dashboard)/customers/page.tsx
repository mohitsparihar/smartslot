import { Card } from '@/components/ui/card'
import { Table, Th, Td } from '@/components/ui/table'
import { createServerClient } from '@/lib/supabase-server'
import { getBusinessId } from '@/lib/get-business-id'

export default async function CustomersPage() {
  const supabase = createServerClient()
  const businessId = await getBusinessId()
  const { data: customers } = await supabase.from('customers').select('*').eq('business_id', businessId!).order('created_at')

  return (
    <Card>
      <h1 className="mb-3 text-2xl font-semibold">Customers</h1>
      <Table>
        <thead><tr><Th>Name</Th><Th>Phone</Th><Th>Total visits</Th></tr></thead>
        <tbody>{customers?.map((c) => <tr key={c.id}><Td>{c.name}</Td><Td>{c.phone}</Td><Td>{c.total_visits}</Td></tr>)}</tbody>
      </Table>
    </Card>
  )
}
