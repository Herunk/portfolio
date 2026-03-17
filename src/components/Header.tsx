const navItems = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0a0a0a]/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="font-semibold tracking-tight text-white/90 hover:text-white"
        >
          Herunk
        </a>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

