import { useAtomValue, useSetAtom } from 'jotai'
import { todosAtom } from '../store/todoStore'
import { TodoInput } from './TodoInput'
import { TodoItem } from './TodoItem'

export function TodoApp() {
  const todos = useAtomValue(todosAtom)
  const setTodos = useSetAtom(todosAtom)

  const activeTodos = todos.filter((t) => !t.completed)
  const completedTodos = todos.filter((t) => t.completed)

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Tasks</h1>
        <p className="text-gray-500">
          {activeTodos.length} items remaining
        </p>
      </header>

      <TodoInput />

      <div className="space-y-3">
        {todos.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            No tasks yet. Add one above!
          </div>
        )}

        {activeTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}

        {completedTodos.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                Completed
              </h2>
              <button
                onClick={clearCompleted}
                className="text-xs text-red-500 hover:text-red-600 hover:underline transition-colors"
              >
                Clear Completed
              </button>
            </div>
            <div className="space-y-3 opacity-75">
              {completedTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
