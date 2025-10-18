import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App(){
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="py-6 text-center text-sm">© {new Date().getFullYear()} Nitha Fathima — Built with React & Tailwind</footer>
    </div>
  )
}
