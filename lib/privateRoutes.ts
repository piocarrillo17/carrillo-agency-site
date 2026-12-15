/** Agent tools and sign-in. Kept out of the sitemap and marked noindex. */
export const AGENT_ROUTES = [
  "/dashboard",
  "/leads",
  "/pipeline",
  "/entry",
  "/leaderboard",
  "/analytics",
  "/goals",
  "/dials",
  "/deposits",
  "/issued",
  "/policies",
  "/closing",
  "/script",
  "/coaching",
  "/hustle",
  "/debt",
  "/calendar",
  "/action-items",
  "/admin",
  "/agents",
  "/settings",
]

export const PRIVATE_PREFIXES = ["/login", "/auth", "/api", ...AGENT_ROUTES]

export function isPrivatePath(pathname: string) {
  return PRIVATE_PREFIXES.some((route) => pathname === route || pathname.startsWith(route + "/"))
}
