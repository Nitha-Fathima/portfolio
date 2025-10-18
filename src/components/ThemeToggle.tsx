import React, {useEffect, useState} from 'react'

export default function ThemeToggle(){
  const [dark, setDark] = useState<boolean>(() => document.documentElement.classList.contains('dark'))
  useEffect(()=>{ document.documentElement.classList.toggle('dark', dark) }, [dark])
  return (
    <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="p-2 rounded-md border">
      {dark ? '🌙' : '☀️'}
    </button>
  )
}
