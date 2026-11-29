import type { ReactNode } from "react"
import { Sidebar } from "~/components/layout/Sidebar"

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-8 items-center bg-primary px-3 text-primary-foreground">
        这里是页头
      </header>
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 border-y border-border bg-background">
          {children}
        </main>
      </div>
      <footer className="flex h-8 items-center bg-background px-3">页脚</footer>
    </div>
  )
}
