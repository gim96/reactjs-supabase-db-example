import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Home() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editing, setEditing] = useState(null)

  // Assumes a `notes` table with columns: id, title, content, created_at
  const fetchNotes = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('notes').select('*').order('created_at', { ascending: false })
    if (error) console.error('Error fetching notes', error)
    else setNotes(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  const createNote = async () => {
    if (!title.trim()) return alert('Title required')
    const { error } = await supabase.from('notes').insert([{ title, content }])
    if (error) return alert(error.message)
    setTitle('')
    setContent('')
    fetchNotes()
  }

  const startEdit = (note) => {
    setEditing(note)
    setTitle(note.title)
    setContent(note.content)
  }

  const saveEdit = async () => {
    if (!editing) return
    const { error } = await supabase.from('notes').update({ title, content }).eq('id', editing.id)
    if (error) return alert(error.message)
    setEditing(null)
    setTitle('')
    setContent('')
    fetchNotes()
  }

  const del = async (id) => {
    if (!confirm('Delete this note?')) return
    const { error } = await supabase.from('notes').delete().eq('id', id)
    if (error) return alert(error.message)
    fetchNotes()
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Create Note</h2>
        <input className="w-full border rounded px-3 py-2 mb-3" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="w-full border rounded px-3 py-2 mb-3" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} rows={4} />
        {editing ? (
          <div className="flex gap-2">
            <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={saveEdit}>Save</button>
            <button className="bg-gray-300 px-4 py-2 rounded" onClick={() => { setEditing(null); setTitle(''); setContent('') }}>Cancel</button>
          </div>
        ) : (
          <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={createNote}>Create</button>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Your notes</h3>
        {loading ? (
          <p>Loading...</p>
        ) : notes.length === 0 ? (
          <p className="text-gray-500">No notes yet.</p>
        ) : (
          <div className="space-y-4">
            {notes.map((n) => (
              <div key={n.id} className="bg-white shadow rounded p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">{n.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{n.content}</p>
                    <div className="text-xs text-gray-400 mt-2">{new Date(n.created_at).toLocaleString()}</div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    <button className="text-sm text-indigo-600" onClick={() => startEdit(n)}>Edit</button>
                    <button className="text-sm text-red-600" onClick={() => del(n.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
