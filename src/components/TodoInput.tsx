import { useSetAtom } from 'jotai'
import { useState } from 'react'
import { todosAtom } from '../store/todoStore'

export function TodoInput() {
  const [text, setText] = useState('')
  const setTodos = useSetAtom(todosAtom)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
      },
    ])
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
      >
        Add
      </button>
    </form>
  )
}
