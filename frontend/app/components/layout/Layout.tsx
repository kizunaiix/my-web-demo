import { ListTodo } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "react-router"
import { Sidebar } from "~/components/layout/Sidebar"
import { ThemeToggle } from "~/components/layout/ThemeToggle"

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-10 items-center justify-between gap-2 bg-primary px-2 text-primary-foreground">
        <Link
          to="/"
          aria-label="返回首页"
          className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-semibold tracking-tight transition-colors hover:bg-primary-foreground/15"
        >
          <ListTodo aria-hidden="true" className="size-5" />
          <span>TODO</span>
        </Link>
        <ThemeToggle />
      </header>
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 border-y border-border bg-background">
          {children}
        </main>
      </div>
    </div>
  )
}
