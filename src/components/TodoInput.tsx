import { useSetAtom } from "jotai";
import { useState } from "react";
import { todosAtom } from "../store/todoStore";

export function TodoInput() {
  const [text, setText] = useState("");
  const setTodos = useSetAtom(todosAtom);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
      },
    ]);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="やるべきことは何ですか？"
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-gray-400"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow-sm hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all font-semibold active:scale-95"
      >
        追加
      </button>
    </form>
  );
}
