import { Header } from '@/components/Header'
import { Loader } from '@/components/Loader'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Hero } from '@/sections/Hero'
import { OffHours } from '@/sections/OffHours'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

export default function App() {
  return (
    <>
      <Loader />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <OffHours />
        <Contact />
      </main>
    </>
  )
}
