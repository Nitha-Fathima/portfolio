import React from 'react'
import { projects } from '../data/projects'
import { motion } from 'framer-motion'

export default function Projects(){
  return (
    <section id="projects" className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold mb-6">Selected Demo Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map(p=> (
            <motion.article key={p.id} initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="p-4 rounded-lg shadow" >
              <h4 className="font-semibold">{p.title}</h4>
              <p className="text-sm mt-2 text-muted">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map(t=> <span key={t} className="text-xs px-2 py-1 border rounded">{t}</span>)}
              </div>
              <div className="mt-4 flex gap-2">
                <a href={p.demo} className="text-sm underline">Live demo</a>
                <a href={p.repo} className="text-sm underline">Repo</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
