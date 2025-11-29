import { useAtomValue, useSetAtom } from "jotai";
import { todosAtom } from "../store/todoStore";
import { TodoInput } from "./TodoInput";
import { TodoItem } from "./TodoItem";

export function TodoApp() {
  const todos = useAtomValue(todosAtom);
  const setTodos = useSetAtom(todosAtom);

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  return (
    <div className="max-w-3xl w-full">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header Section */}
        <div className="bg-gray-50/50 p-8 border-b border-gray-100">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight">
              タスク管理
            </h1>
            <p className="text-gray-500 font-medium">
              残り {activeTodos.length} 件
            </p>
          </header>
          <TodoInput />
        </div>

        {/* List Section */}
        <div className="p-8 bg-gray-50/30 min-h-[400px]">
          <div className="space-y-4">
            {todos.length === 0 && (
              <div className="text-center py-16 text-gray-400 bg-white/50 rounded-2xl border-2 border-dashed border-gray-200">
                <p className="text-lg font-medium text-gray-500">
                  タスクがありません
                </p>
                <p className="text-sm mt-2 text-gray-400">
                  新しいタスクを追加して始めましょう
                </p>
              </div>
            )}

            {activeTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}

            {completedTodos.length > 0 && (
              <div className="mt-10 pt-6 border-t border-gray-200/60">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    完了済み
                  </h2>
                  <button
                    type="button"
                    onClick={clearCompleted}
                    className="text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    完了済みを削除
                  </button>
                </div>
                <div className="space-y-4 opacity-60 hover:opacity-100 transition-opacity duration-300">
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
  );
}
