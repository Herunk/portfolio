import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <div className="min-h-svh bg-[#0a0a0a] text-white">
      <Header />
      <main>
        <Hero />
        <Projects />
      </main>
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto max-w-6xl px-4 text-sm text-white/50 sm:px-6">
          © {new Date().getFullYear()} Herunk. Built with React + Vite + Tailwind CSS.
        </div>
      </footer>
    </div>
  )
}

export default App
