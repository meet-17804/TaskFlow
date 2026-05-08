import { useState } from "react";

import { useDispatch } from "react-redux";

import { createTodo } from "../../features/auth/todos/todoSlice";

function TodoForm() {

  const dispatch = useDispatch();

  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim() || !dueDate) return;

    dispatch(
      createTodo({
        task,
        dueDate,
        priority,
      })
    );

    setTask("");
    setDueDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-4"
    >

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="
          border border-gray-200
          rounded-2xl
          px-4 py-3
          flex-1
        "
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="
          border border-gray-200
          rounded-2xl
          px-4 py-3
        "
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="
          border border-gray-200
          rounded-2xl
          px-4 py-3
        "
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        className="
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-6 py-3
          rounded-2xl
        "
      >
        Add Task
      </button>

    </form>
  );
}

export default TodoForm;