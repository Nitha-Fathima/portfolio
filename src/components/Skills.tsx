import React from 'react'

const skills = [
  {name: 'React', icon: '/icons/react.svg'},
  {name: 'TypeScript', icon: '/icons/typescript.svg'},
  {name: 'Tailwind', icon: '/icons/tailwind.svg'},
  {name: 'Redux', icon: '/icons/redux.svg'},
  {name: 'REST APIs', icon: '/icons/api.svg'},
  {name: 'CI/CD', icon: '/icons/ci.svg'},
  {name: 'Unit testing', icon: '/icons/test.svg'},
]

export default function Skills(){
  return (
    <section className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold mb-6">Skills</h3>
        <div className="flex flex-wrap gap-4">
          {skills.map(s=> (
            <div key={s.name} className="w-28 p-3 bg-card rounded-md flex flex-col items-center gap-2">
              <img src={s.icon} alt={s.name} className="w-8 h-8"/>
              <div className="text-sm">{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
