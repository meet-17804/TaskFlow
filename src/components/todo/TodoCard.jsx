/* 
  Top : Checkbox
        Task 
  Middle : Description
           Priority badge
  Bottom : Due date
           Action buttons               
*/
import { useState } from "react";

import { useDispatch } from "react-redux";

import {
  deleteTodo,
  updateTodo,
  toggleTodo,
} from "../../features/auth/todos/todoSlice";

function TodoCard({ task }) {

  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const [editTask, setEditTask] = useState(
    task.task || ""
  );

  const [editDueDate, setEditDueDate] = useState(
    task.dueDate
      ? task.dueDate.split("T")[0]
      : ""
  );

  const handleDelete = () => {
    dispatch(deleteTodo(task._id));
  };

  const handleToggle = () => {
    dispatch(toggleTodo(task._id));
  };

  const handleUpdate = () => {

    if (!editTask.trim()) return;

    dispatch(
      updateTodo({
        id: task._id,
        updatedData: {
          task: editTask,
          dueDate: editDueDate,
        },
      })
    );

    setIsEditing(false);
  };

  return (
    <div className="
      bg-white
      border border-gray-200
      rounded-3xl
      p-6
      shadow-sm
    ">

      {isEditing ? (

        <div className="space-y-4">

          <input
            type="text"
            value={editTask}
            onChange={(e) =>
              setEditTask(e.target.value)
            }
            className="
              w-full
              border border-gray-200
              rounded-2xl
              px-4 py-3
            "
          />

          <input
            type="date"
            value={editDueDate}
            onChange={(e) =>
              setEditDueDate(e.target.value)
            }
            className="
              border border-gray-200
              rounded-2xl
              px-4 py-3
            "
          />

          <div className="flex gap-3">

            <button
              onClick={handleUpdate}
              className="
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                px-5 py-2 rounded-2xl
              "
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="
                border border-gray-200
                px-5 py-2 rounded-2xl
              "
            >
              Cancel
            </button>

          </div>

        </div>

      ) : (

        <div className="flex items-start justify-between gap-6">

          <div>

            <h3 className="
              text-lg
              font-semibold
              text-gray-900
              mb-2
            ">
              {task.task}
            </h3>

            <p className="text-sm text-gray-500">
              Due:
              {" "}
              {task.dueDate
                ? new Date(task.dueDate)
                    .toLocaleDateString()
                : "No date"}
            </p>

            <div className="mt-3">

              <span className={`
                inline-flex items-center
                px-3 py-1 rounded-full text-xs font-medium
                ${
                  task.completed
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }
              `}>
                {task.completed
                  ? "Completed"
                  : "Pending"}
              </span>

            </div>

          </div>

          <div className="flex gap-3">

            <button
              onClick={handleToggle}
              className="
                border border-gray-200
                px-4 py-2 rounded-2xl
              "
            >
              {task.completed
                ? "Undo"
                : "Complete"}
            </button>

            <button
              onClick={() => setIsEditing(true)}
              className="
                border border-gray-200
                px-4 py-2 rounded-2xl
              "
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="
                bg-red-50
                text-red-600
                px-4 py-2 rounded-2xl
              "
            >
              Delete
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default TodoCard;