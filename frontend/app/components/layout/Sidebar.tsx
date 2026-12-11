const navItems = ["我的计划", "重要", "未完成"]

export function Sidebar() {
  return (
    <aside className="bg-sidebar border-border border-r w-48 text-sidebar-foreground shrink-0">
      <nav aria-label="任务筛选" className="flex flex-col gap-1 p-2">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            className="hover:bg-sidebar-accent px-3 py-2 rounded-md text-sm text-left hover:text-sidebar-accent-foreground"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  )
}
