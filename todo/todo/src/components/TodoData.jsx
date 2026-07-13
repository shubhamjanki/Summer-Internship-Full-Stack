import { useState } from "react";

export const initialTodos = [
  { id: 1, title: "Buy groceries", completed: false },
  { id: 2, title: "Clean the house", completed: true },
  { id: 3, title: "Finish project", completed: false },
];

export default function useTodos() {
  const [todos, setTodos] = useState(initialTodos);

  return { todos, setTodos };
}