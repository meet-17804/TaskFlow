import { useEffect, useState } from "react";

import {
  X,
} from "lucide-react";

import { useDispatch }
from "react-redux";

import {
  updateTodo,
} from "../../features/auth/todos/todoSlice";


function EditTaskModal({
  isOpen,
  onClose,
  task,
}) {

  const dispatch = useDispatch();


  const [formData, setFormData] =
    useState({

      task: "",
      dueDate: "",
      priority: "Medium",

    });


  /*
  =========================
  PREFILL FORM
  =========================
  */

  useEffect(() => {

    if (task) {

      setFormData({

        task: task.task || "",

        dueDate:
          task.dueDate?.split("T")[0] || "",

        priority:
          task.priority || "Medium",

      });

    }

  }, [task]);


  /*
  =========================
  HANDLE INPUT
  =========================
  */

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };


  /*
  =========================
  HANDLE UPDATE
  =========================
  */

  const handleSubmit = (e) => {

    e.preventDefault();


    if (!formData.task.trim()) {
      return;
    }


    dispatch(updateTodo({

      id: task._id,

      updatedData: formData,

    }));


    onClose();

  };


  /*
  =========================
  HIDE MODAL
  =========================
  */

  if (!isOpen) return null;


  return (

    <div className="
      fixed inset-0
      z-50
      bg-black/40
      backdrop-blur-sm
      flex items-center
      justify-center
      p-4
    ">

      <div className="
        bg-white
        w-full
        max-w-2xl
        rounded-3xl
        shadow-2xl
        border border-gray-200
        overflow-hidden
      ">

        {/* HEADER */}

        <div className="
          flex items-center
          justify-between
          px-6 py-5
          border-b border-gray-200
        ">

          <div>

            <h2 className="
              text-2xl font-bold
              text-gray-900
            ">
              Edit Task
            </h2>

            <p className="
              text-sm text-gray-500 mt-1
            ">
              Update your task details.
            </p>

          </div>


          <button
            onClick={onClose}
            className="
              w-11 h-11
              rounded-2xl
              hover:bg-gray-100
              flex items-center
              justify-center
              transition-all
            "
          >

            <X
              size={20}
              className="text-gray-600"
            />

          </button>

        </div>


        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-6"
        >

          {/* TASK */}

          <div>

            <label className="
              block text-sm font-medium
              text-gray-700 mb-2
            ">
              Task Name
            </label>

            <input
              type="text"
              name="task"
              value={formData.task}
              onChange={handleChange}
              placeholder="Update task..."
              className="
                w-full
                border border-gray-200
                rounded-2xl
                px-4 py-3
                focus:outline-none
                focus:ring-2
                focus:ring-gray-900
              "
            />

          </div>


          {/* DATE */}

          <div>

            <label className="
              block text-sm font-medium
              text-gray-700 mb-2
            ">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="
                w-full
                border border-gray-200
                rounded-2xl
                px-4 py-3
                focus:outline-none
                focus:ring-2
                focus:ring-gray-900
              "
            />

          </div>


          {/* PRIORITY */}

          <div>

            <label className="
              block text-sm font-medium
              text-gray-700 mb-2
            ">
              Priority
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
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

          </div>


          {/* ACTIONS */}

          <div className="
            flex items-center
            justify-end
            gap-4
            pt-4
          ">

            <button
              type="button"
              onClick={onClose}
              className="
                px-5 py-3
                rounded-2xl
                border border-gray-200
                text-gray-700
                hover:bg-gray-100
                transition-all
              "
            >
              Cancel
            </button>


            <button
              type="submit"
              className="
                bg-gray-900
                hover:bg-black
                text-white
                px-6 py-3
                rounded-2xl
                font-medium
                transition-all
              "
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default EditTaskModal;