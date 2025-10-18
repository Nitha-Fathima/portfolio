import React from 'react'
import ThemeToggle from './ThemeToggle'

export default function Header(){
  return (
    <header className="py-6">
      <div className="container flex items-center justify-between">
        <h1 className="text-xl font-semibold">Nitha Fathima</h1>
        <div className="flex items-center gap-4">
          <a href="#projects" className="text-sm">Work</a>
          <a href="#contact" className="text-sm">Contact</a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
