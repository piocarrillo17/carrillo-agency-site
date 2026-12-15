import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { AGENT_ROUTES, isPrivatePath } from '@/lib/privateRoutes'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-locale', pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en')

  const isAgentRoute = AGENT_ROUTES.some(r => pathname === r || pathname.startsWith(r + '/'))
  if (!isAgentRoute) {
    const response = NextResponse.next({ request: { headers: requestHeaders } })
    if (isPrivatePath(pathname)) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const { data: profile } = await supabase.from('profiles').select('id').eq('id', user.id).maybeSingle()
  if (!profile) return NextResponse.redirect(new URL('/login?access=required', request.url))
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)).*)',
  ],
}
