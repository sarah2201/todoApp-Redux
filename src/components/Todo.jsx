// src/components/TodoPage.jsx
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./store/todoSlice";
import {motion} from "framer-motion";

export default function TodoPage() {
  const [input, setInput] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-100 dark:from-gray-900 dark:via-purple-950 dark:to-black py-12 px-4">
      <div className="max-w-lg mx-auto bg-white/80 dark:bg-slate-800/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 transition-all">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600">
          📝 My To-Do List
        </h1>

        {/* Add Task Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1 px-5 py-3 rounded-xl border border-gray-300 dark:border-slate-600 focus:outline-none focus:ring-4 focus:ring-yellow-300/50 dark:bg-slate-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-500 hover:to-pink-600 text-white font-medium px-5 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition"
            >
              ➕
            </button>
          </div>
        </form>

        {/* Task List */}
        <ul className="space-y-3">
          {todos.length === 0 ? (
            <p className="text-center text-slate-500 dark:text-slate-400 italic">
              No tasks yet. Add one above!
            </p>
          ) : (
            todos.map((todo) => (
              <motion.li
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                  key={todo.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700/60 dark:to-slate-800/50 rounded-2xl shadow-sm hover:shadow-md transition group"
                >
                  {/* Task Text */}
                  <span
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`flex-1 cursor-pointer transition-all duration-200 ${
                      todo.completed
                        ? "line-through text-slate-400 dark:text-slate-500 italic"
                        : "font-medium text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {todo.text}
                  </span>

                  {/* Action Buttons */}
                  <div className="flex gap-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => dispatch(toggleTodo(todo.id))}
                      className={`text-xs px-3 py-1.5 rounded-full font-medium transition ${
                        todo.completed
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                          : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                      }`}
                    >
                      {todo.completed ? "Undo" : "Done"}
                    </button>
                    <button
                      onClick={() => dispatch(deleteTodo(todo.id))}
                      className="bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white text-xs px-3 py-1.5 rounded-full shadow-sm hover:shadow transition transform hover:scale-105"
                    >
                      🗑️
                    </button>
                  </div>
            
              </motion.li>
            ))
          )}
        </ul>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          {todos.filter((t) => t.completed).length} of {todos.length} completed
        </div>
      </div>
    </div>
  );
}
