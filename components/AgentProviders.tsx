"use client"
import ThemeProvider from "@/components/ThemeProvider"
import ToastProvider from "@/components/Toast"

export default function AgentProviders({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "var(--font-inter), Inter, system-ui, sans-serif" }}>
      <ThemeProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </ThemeProvider>
    </div>
  )
}
