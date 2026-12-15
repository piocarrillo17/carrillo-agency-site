import type { Metadata } from "next"
import AgentProviders from "@/components/AgentProviders"

export const metadata: Metadata = {
  title: { absolute: "Agent tools | The Carrillo Agency" },
  robots: { index: false, follow: false },
}

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return <AgentProviders>{children}</AgentProviders>
}
