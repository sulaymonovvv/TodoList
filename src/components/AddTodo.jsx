import React, { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { FaPlus } from "react-icons/fa6";

const AddTodo = () => {
  const { dispatch } = useContext(TodoContext);
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch({ type: "ADD", payload: text });
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yangi vazifa..."
        className="flex-1 px-3 py-2 rounded bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-red-400"
      />
      <button
        type="submit"
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
      >
        <FaPlus />
      </button>
    </form>
  );
};

export default AddTodo;
