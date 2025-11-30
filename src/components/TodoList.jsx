import React, { useContext, useState, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";
import { ImPencil2 } from "react-icons/im";
import { FaTrashCan } from "react-icons/fa6";

const TodoList = () => {
  const { state, dispatch } = useContext(TodoContext);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const filtered = useMemo(() => {
    if (state.filter === "COMPLETED")
      return state.todos.filter((t) => t.completed);
    if (state.filter === "ACTIVE")
      return state.todos.filter((t) => !t.completed);
    return state.todos;
  }, [state.todos, state.filter]);

  const saveEdit = (id) => {
    if (editText.trim()) {
      dispatch({ type: "EDIT", payload: { id, text: editText } });
      setEditId(null);
      setEditText("");
    }
  };

  return (
    <ul className="space-y-4">
      {filtered.map((todo) => (
        <li
          key={todo.id}
          className="bg-white/10 p-4 rounded flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border border-white/20"
        >
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={() => dispatch({ type: "TOGGLE", payload: todo.id })}
              className={`w-5 h-5 rounded-full border ${
                todo.completed
                  ? "bg-green-500 border-green-500"
                  : "border-white/40"
              }`}
            />
            {editId === todo.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="flex-1 bg-transparent border-b border-white/30 text-white focus:outline-none"
              />
            ) : (
              <span
                className={`flex-1 ${
                  todo.completed ? "line-through text-white/50" : "text-white"
                }`}
              >
                {todo.text}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {editId === todo.id ? (
              <button
                onClick={() => saveEdit(todo.id)}
                className="px-3 py-1 rounded bg-green-500 hover:bg-green-600 text-white"
              >
                Saqlash
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }}
                className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-white"
              >
                <ImPencil2 />
              </button>
            )}
            <button
              onClick={() => dispatch({ type: "DELETE", payload: todo.id })}
              className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white"
            >
              <FaTrashCan />
            </button>
          </div>

          <div className="text-xs text-white/60 mt-1 sm:mt-0 sm:text-right">
            <div>Vazifa kiritildi: {formatTime(todo.createdAt)}</div>
            {todo.updatedAt && (
              <div>O'zgartirildi: {formatTime(todo.updatedAt)}</div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

function formatTime(date) {
  const d = new Date(date);
  return d.toLocaleString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default TodoList;
