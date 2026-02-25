import { NextResponse, type NextRequest } from 'next/server'
import { createMiddlewareSupabaseClient } from '@/lib/supabase-server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareSupabaseClient(req, res)
  const { data: { session } } = await supabase.auth.getSession()

  const isDashboardRoute = ['/dashboard', '/calendar', '/services', '/customers', '/settings'].some((path) =>
    req.nextUrl.pathname.startsWith(path)
  )

  if (isDashboardRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return res
}

export const config = {
  matcher: ['/dashboard/:path*', '/calendar/:path*', '/services/:path*', '/customers/:path*', '/settings/:path*']
}
