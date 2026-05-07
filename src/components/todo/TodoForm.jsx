import { useState } from "react";
import { useDispatch } from "react-redux";
import { createTodo } from "../../features/auth/todos/todoSlice";

function TodoForm() {

  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    dispatch(createTodo({ title, priority }));

    setTitle(""); // reset input
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">

      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 mr-2"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border p-2 mr-2"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button className="bg-indigo-600 text-white px-4 py-2">
        Add
      </button>

    </form>
  );
}

export default TodoForm;