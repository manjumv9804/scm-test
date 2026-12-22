import { Plus } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

interface TodoInputProps {
  onAdd: (text: string) => void
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!text.trim()) return
    onAdd(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 sm:gap-3">
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs to be done?"
        aria-label="New todo text"
        className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition focus:border-purple-light focus:ring-2 focus:ring-purple-light/40 sm:text-base"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        aria-label="Add todo"
        className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-purple-light/60 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  )
}
