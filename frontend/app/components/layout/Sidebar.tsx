const navItems = ["我的计划", "重要", "未完成"]

export function Sidebar() {
  return (
    <aside className="w-48 shrink-0 border-r border-border bg-sidebar text-sidebar-foreground">
      <nav aria-label="任务筛选" className="flex flex-col gap-1 p-2">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            className="rounded-md px-3 py-2 text-left text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  )
}
