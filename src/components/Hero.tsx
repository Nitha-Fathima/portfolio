import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="py-12">
      <div className="container">
        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
          <p className="text-sm">Hi, I’m</p>
          <h2 className="text-4xl font-bold">Nitha Fathima</h2>
          <p className="mt-4 text-lg text-muted">Frontend Developer | React, TypeScript, Tailwind CSS</p>
          <p className="mt-6 max-w-xl">I build responsive and visually engaging web applications focused on user experience. Demo projects are shown to respect NDAs from past work in banking and retail domains.</p>
          <div className="mt-6 flex gap-4">
            <a href="#projects" className="px-4 py-2 rounded bg-blue-600 text-white">View Work</a>
            <a href="#contact" className="px-4 py-2 rounded border">Contact</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
