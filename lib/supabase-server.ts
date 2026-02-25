import { cookies } from 'next/headers'
import { createServerComponentClient, createServerActionClient, createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { type NextRequest, NextResponse } from 'next/server'
import { type Database } from '@/types/database'

export const createServerClient = () => createServerComponentClient<Database>({ cookies })
export const createActionClient = () => createServerActionClient<Database>({ cookies })
export const createMiddlewareSupabaseClient = (req: NextRequest, res: NextResponse) =>
  createMiddlewareClient<Database>({ req, res })
