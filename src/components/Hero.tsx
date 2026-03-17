import avatarSrc from '../assets/avatar.svg'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-sky-400/20 to-emerald-400/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/70 backdrop-blur">
              深色主题 · 渐变强调 · 移动端适配
            </p>

            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              你好，我是{' '}
              <span className="bg-gradient-to-r from-fuchsia-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                Herunk
              </span>
              <span className="text-white/90">。</span>
            </h1>

            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              我专注于用 React + TypeScript 构建现代 Web 应用，喜欢把复杂问题拆解成清晰的组件与可维护的设计系统。
            </p>
          </div>

          <div className="flex items-center justify-start md:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-r from-fuchsia-500/30 via-sky-400/30 to-emerald-400/30 blur-2xl" />
              <img
                src={avatarSrc}
                alt="头像"
                loading="lazy"
                className="h-40 w-40 rounded-full border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:h-48 sm:w-48"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

