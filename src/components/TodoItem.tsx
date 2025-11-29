import { useSetAtom } from "jotai";
import { useState } from "react";
import { type Todo, todosAtom } from "../store/todoStore";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const setTodos = useSetAtom(todosAtom);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const toggleTodo = () => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t,
      ),
    );
  };

  const deleteTodo = () => {
    setTodos((prev) => prev.filter((t) => t.id !== todo.id));
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, text: editText.trim() } : t)),
    );
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm border border-gray-100 group hover:shadow-md hover:border-indigo-200 transition-all animate-in fade-in slide-in-from-bottom-2 duration-300 w-full">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleTodo}
        className="w-6 h-6 text-indigo-600 rounded-lg border-gray-300 focus:ring-indigo-500 cursor-pointer transition-colors"
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <button
          type="button"
          className={`flex-1 cursor-pointer select-none text-left ${
            todo.completed ? "text-gray-400 line-through" : "text-gray-700"
          }`}
          onClick={() => setIsEditing(true)}
        >
          {todo.text}
        </button>
      )}

      <button
        type="button"
        onClick={deleteTodo}
        className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
        aria-label="タスクを削除"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <title>削除</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>
    </div>
  );
}
