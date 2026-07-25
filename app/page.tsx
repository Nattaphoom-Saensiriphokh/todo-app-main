"use client";

import { useEffect, useState } from "react";
import TodoItem from "./_components/todoitem";
import type { ITodo } from "../types/iTodo";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState<ITodo[]>([]);

  // โหลดข้อมูล
  useEffect(() => {
    const saved = localStorage.getItem("todo_datastorage");

    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // บันทึกทุกครั้งที่ todos เปลี่ยน
  useEffect(() => {
    localStorage.setItem("todo_datastorage", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() === "") return;

    const newTodo: ITodo = {
      id: Date.now(),
      value: inputValue,
      isCompleted: false,
      dueDate,
    };

    setTodos([...todos, newTodo]);

    setInputValue("");
    setDueDate("");
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  };

  const editTodo = (id: number, text: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, value: text } : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.isCompleted;
    if (filter === "active") return !todo.isCompleted;
    return true;
  });

  return (
    <main className="container">

      <h1>Todo Application</h1>

      <div className="addBox">

        <input
          placeholder="New Todo"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={addTodo}>Add</button>

      </div>

      <div className="filter">

        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

      </div>

      <div>

        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            value={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
            onEdit={editTodo}
          />
        ))}

      </div>

    </main>
  );
}