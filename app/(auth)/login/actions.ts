'use server'

import { revalidatePath } from 'next/cache'
import { createActionClient } from '@/lib/supabase-server'

export async function sendOtp(formData: FormData) {
  const phone = String(formData.get('phone') || '')
  const supabase = createActionClient()

  const { error } = await supabase.auth.signInWithOtp({ phone })
  if (error) return { error: error.message }
  return { success: true }
}

export async function verifyOtp(formData: FormData) {
  const phone = String(formData.get('phone') || '')
  const token = String(formData.get('token') || '')
  const businessName = String(formData.get('businessName') || 'My Salon')

  const supabase = createActionClient()
  const verify = await supabase.auth.verifyOtp({ phone, token, type: 'sms' })
  if (verify.error || !verify.data.user) return { error: verify.error?.message || 'Unable to verify OTP' }

  const userId = verify.data.user.id
  const { data: profile } = await supabase.from('users').select('id,business_id').eq('id', userId).maybeSingle()

  if (!profile) {
    const slug = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const { data: business, error: businessError } = await supabase
      .from('businesses')
      .insert({ name: businessName, slug, phone })
      .select('id')
      .single()

    if (businessError || !business) return { error: businessError?.message || 'Failed to create business' }

    const { error: userError } = await supabase.from('users').insert({ id: userId, business_id: business.id, role: 'owner' })
    if (userError) return { error: userError.message }
  }

  revalidatePath('/dashboard')
  return { success: true }
}
