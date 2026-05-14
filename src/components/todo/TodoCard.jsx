/* 
  Top : Checkbox
        Task 
  Middle : Description
           Priority badge
  Bottom : Due date
           Action buttons               
*/
import { useState } from "react";
import EditTaskModal from "./EditTaskModal";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Pencil,
  Trash2,
} from "lucide-react";

import { useDispatch }
from "react-redux";

import {
  deleteTodo,
  toggleTodo,
} from "../../features/auth/todos/todoSlice";

import toast from "react-hot-toast";


function TodoCard({ task }) {

  const dispatch = useDispatch();
  const [isEditOpen, setIsEditOpen] = useState(false);

const handleDelete = async () => {

  const confirmed =
    window.confirm(

      "Delete this task?"

    );

  if (!confirmed) return;


  try {

    await dispatch(
      deleteTodo(task._id)
    ).unwrap();

    toast.success(
      "Task deleted"
    );

  }

  catch {

    toast.error(
      "Delete failed"
    );

  }

};


  const handleToggle = async () => {

  try {

    await dispatch(
      toggleTodo(task._id)
    ).unwrap();


    toast.success(

      task.completed
        ? "Task reopened"
        : "Task completed"

    );

  }

  catch {

    toast.error(
      "Action failed"
    );

  }

};


  const priorityStyles = {

    High:
      "bg-red-100 text-red-700",

    Medium:
      "bg-yellow-100 text-yellow-700",

    Low:
      "bg-green-100 text-green-700",

  };


  const formattedDate =
    new Date(task.dueDate)
      .toLocaleDateString();

const actionButtonClass = `
  h-11
  px-4
  rounded-2xl
  flex items-center
  justify-center
  gap-2
  text-sm
  font-medium
  transition-all
`;
  return (

    <div className="
      bg-white
      border border-gray-200
      rounded-3xl
      p-6
      shadow-sm
      hover:shadow-md
      hover:-translate-y-1
      transition-all
     ">

      <div className="
        flex flex-col lg:flex-row
        lg:items-start
        lg:justify-between
        gap-6
      ">

        {/* LEFT CONTENT */}

        <div className="flex-1">

          {/* BADGES */}

          <div className="
            flex flex-wrap items-center
            gap-3 mb-4
          ">

            <span className={`
              px-3 py-1
              rounded-full
              text-xs font-semibold
              ${priorityStyles[task.priority]}
            `}>

              {task.priority} Priority

            </span>


            {task.completed ? (

              <span className="
                px-3 py-1
                rounded-full
                text-xs font-semibold
                bg-green-100
                text-green-700
                flex items-center gap-1
              ">

                <CheckCircle2 size={14} />

                Completed

              </span>

            ) : (

              <span className="
                px-3 py-1
                rounded-full
                text-xs font-semibold
                bg-gray-100
                text-gray-700
                flex items-center gap-1
              ">

                <Clock3 size={14} />

                Pending

              </span>

            )}

          </div>


          {/* TASK TITLE */}

          <h3 className={`
            text-2xl font-semibold
            leading-tight
            ${task.completed
              ? "line-through text-gray-400"
              : "text-gray-900"
            }
          `}>

            {task.task}

          </h3>


          {/* DATE */}

          <div className="
            flex items-center gap-2
            mt-4 text-sm text-gray-500
          ">

            <CalendarDays size={16} />

            Due: {formattedDate}

          </div>

        </div>


        {/* ACTIONS */}

        <div className="
          flex items-center gap-3
        ">

          {/* COMPLETE */}

          <button

  onClick={handleToggle}

  className={`
    ${actionButtonClass}

    ${
      task.completed

      ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"

      : "bg-green-100 text-green-700 hover:bg-green-200"
    }
  `}
>

  {task.completed
    ? "Reopen"
    : "Complete"}

</button>
<p className="
  text-xs
  text-gray-400
  mt-4
">

  Last updated:
  {" "}
  {new Date(
    task.updatedAt
  ).toLocaleString()}

</p>


          {/* EDIT */}

          <button onClick={() => setIsEditOpen(true)} 
            className={`
           ${actionButtonClass}
            bg-gray-200
            text-gray-700
            hover:bg-gray-50
`          }>

            <Pencil
              size={18}
              className="text-gray-600"
            />

          </button>
          <p className="
  text-xs
  text-gray-400
  mt-4
">

  Last updated:
  {" "}
  {new Date(
    task.updatedAt
  ).toLocaleString()}

</p>


          {/* DELETE */}

          <button
            onClick={handleDelete}
            className={`
            ${actionButtonClass}
             bg-red-100
             text-red-700
             hover:bg-red-50
`           }
            >
          
            <Trash2
              size={18}
              className="text-red-600"
            />

          </button>
          <p className="
  text-xs
  text-gray-400
  mt-4
">

  Last updated:
  {" "}
  {new Date(
    task.updatedAt
  ).toLocaleString()}

</p>

        </div>

      </div>
      <EditTaskModal

       isOpen={isEditOpen}

       onClose={() =>
       setIsEditOpen(false)
       }

       task={task}

       />
    </div>

  );
}

export default TodoCard;