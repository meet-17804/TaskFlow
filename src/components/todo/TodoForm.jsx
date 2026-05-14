import { useState } from "react";

import { useDispatch } from "react-redux";

import { createTodo } from "../../features/auth/todos/todoSlice";

import toast from "react-hot-toast";

function TodoForm() {

  const dispatch = useDispatch();

  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");

const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    await dispatch(createTodo({

      task,

      dueDate,

      priority,

      status

    })).unwrap();


    toast.success(
      "Task created successfully"
    );


    setTask("");
    setDueDate("");
    setPriority("Medium");

  }

  catch (error) {

    toast.error(
      "Failed to create task"
    );

  }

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

    <div>

      <label className="
      block text-sm font-medium
      text-gray-700 mb-2
      ">
       Priority
      </label>

       <select
        value={priority}
        onChange={(e) =>
        setPriority(e.target.value)
      }
       className="
        w-full
        border border-gray-200
        rounded-2xl
        px-4 py-3
        bg-white
        focus:outline-none
        focus:ring-2
        focus:ring-gray-900
      "
      >

    <option value="Low">
      Low
    </option>

    <option value="Medium">
      Medium
    </option>

    <option value="High">
      High
    </option>

  </select>

  <select

  value={status}

  onChange={(e) =>
    setStatus(e.target.value)
  }

  className="
    w-full
    rounded-2xl
    border
    border-gray-200
    bg-white
    px-4
    py-3
    text-sm
    font-medium
  "
>

  <option value="Pending">
    Pending
  </option>

  <option value="In Progress">
    In Progress
  </option>

  <option value="Completed">
    Completed
  </option>

</select>

</div>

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