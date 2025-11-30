// src/App.jsx
import React from "react";
import { TodoProvider } from "./context/TodoContext";
import Header from "./components/Header";
import AddTodo from "./components/AddTodo";
import FilterMenu from "./components/FilterMenu";
import TodoList from "./components/TodoList";

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 text-white p-6">
        <div className="max-w-xl mx-auto bg-black/50 rounded-lg p-6 shadow-lg">
          <Header />
          <AddTodo />
          <FilterMenu />
          <TodoList />
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
