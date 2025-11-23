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
    <div className="max-w-3xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-purple-600 mb-2 tracking-tight">
          タスク管理
        </h1>
        <p className="text-gray-500 font-medium">
          残り {activeTodos.length} 件
        </p>
      </header>

      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="p-6 bg-gray-50/50 border-b border-gray-100">
          <TodoInput />
        </div>

        <div className="p-6">
          <div className="space-y-3">
            {todos.length === 0 && (
              <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <p>タスクがありません</p>
                <p className="text-sm mt-1">新しいタスクを追加してください</p>
              </div>
            )}

            {activeTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}

            {completedTodos.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    完了済み
                  </h2>
                  <button
                    onClick={clearCompleted}
                    className="text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                  >
                    完了済みを削除
                  </button>
                </div>
                <div className="space-y-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
                  {completedTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
