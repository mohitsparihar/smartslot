import { createServerClient } from '@/lib/supabase-server'

export async function getBusinessId() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase.from('users').select('business_id').eq('id', user.id).single()
  return data?.business_id ?? null
}
