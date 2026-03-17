import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            项目展示
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
            下面是一些代表性项目。你可以把占位截图与链接替换为真实内容。
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm backdrop-blur transition hover:border-white/20"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute -top-28 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-sky-400/20 to-emerald-400/20 blur-3xl" />
            </div>

            <div className="p-4 sm:p-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                <img
                  src={p.screenshotSrc}
                  alt={`${p.title} 截图`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover opacity-95 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {p.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(p.links?.demo || p.links?.repo) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {p.links?.demo && (
                    <a
                      href={p.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 transition hover:border-white/20 hover:bg-white/10"
                    >
                      预览
                    </a>
                  )}
                  {p.links?.repo && (
                    <a
                      href={p.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 transition hover:border-white/20 hover:bg-white/10"
                    >
                      源码
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

