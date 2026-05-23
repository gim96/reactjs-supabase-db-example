import React, { useEffect, useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { supabase } from './supabaseClient'

export default function App() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() => {
    let mounted = true
    supabase.auth.getUser().then(({ data }) => {
      if (mounted) setUser(data.user)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      mounted = false
      if (listener?.subscription) listener.subscription.unsubscribe()
    }
  }, [])

  // App acts as a layout: header + Outlet for routed pages
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <nav className="max-w-4xl mx-auto p-6  text-center text-black font-bold text-lg">
          Supabase Database CRUD Example
        </nav>
        
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <Outlet context={{ user, setUser }} />
      </main>
    </div>
  )
}
