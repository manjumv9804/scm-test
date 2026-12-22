import clsx from 'clsx'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const commitEdit = () => {
    const trimmed = draft.trim()
    if (trimmed) {
      onEdit(todo.id, trimmed)
      setIsEditing(false)
    } else {
      setDraft(todo.text)
      setIsEditing(false)
    }
  }

  const cancelEdit = () => {
    setDraft(todo.text)
    setIsEditing(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') commitEdit()
    if (event.key === 'Escape') cancelEdit()
  }

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition animate-fade-in hover:shadow-md',
        todo.completed && 'bg-slate-50',
      )}
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        className={clsx(
          'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-purple-500 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white'
            : 'border-slate-300 text-transparent hover:border-purple-light',
        )}
      >
        <Check className="h-3.5 w-3.5" />
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded-lg border border-purple-light bg-white px-2 py-1 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-purple-light/40 sm:text-base"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={clsx(
            'flex-1 break-words text-sm text-slate-800 sm:text-base',
            todo.completed && 'text-slate-400 line-through',
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100 sm:opacity-100">
        {isEditing ? (
          <button
            type="button"
            onClick={cancelEdit}
            aria-label="Cancel edit"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit todo"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-purple-500"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  )
}
