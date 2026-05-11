import { useEffect } from "react";

import {
  Clock3,
} from "lucide-react";

import { useDispatch, useSelector }
from "react-redux";

import TodoCard
from "../../components/todo/TodoCard";

import {
  fetchTodos,
} from "../../features/auth/todos/todoSlice";


function OverdueTasks() {

  const dispatch = useDispatch();

  const {
    todos = [],
    isLoading,
  } = useSelector(
    (state) => state.todos
  );


  useEffect(() => {

    dispatch(fetchTodos());

  }, [dispatch]);


  const today = new Date();

  const overdueTodos =
    todos.filter((todo) => {

      return (
        !todo.completed &&
        new Date(todo.dueDate) < today
      );

    });


  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <p className="
          text-sm text-gray-500 mb-2
        ">
          Deadlines
        </p>

        <h1 className="
          text-4xl font-bold
          tracking-tight text-gray-900
        ">
          Overdue Tasks
        </h1>

      </div>


      {/* CARD */}

      <div className="
        bg-white border border-gray-200
        rounded-3xl p-6 shadow-sm
      ">

        <div className="
          flex items-center gap-4
        ">

          <div className="
            w-12 h-12 rounded-2xl
            bg-red-100
            flex items-center justify-center
          ">

            <Clock3
              size={22}
              className="text-red-600"
            />

          </div>

          <div>

            <p className="
              text-sm text-gray-500
            ">
              Overdue Tasks
            </p>

            <h2 className="
              text-3xl font-bold
              text-red-600
            ">
              {overdueTodos.length}
            </h2>

          </div>

        </div>

      </div>


      {/* LIST */}

      {isLoading ? (

        <div className="grid gap-5">

          {[1,2].map((item) => (

            <div
              key={item}
              className="
                h-32 rounded-3xl
                bg-gray-200 animate-pulse
              "
            />

          ))}

        </div>

      ) : overdueTodos.length === 0 ? (

        <div className="
          bg-white border border-dashed
          border-gray-300 rounded-3xl
          p-16 text-center shadow-sm
        ">

          <h3 className="
            text-2xl font-semibold
            text-gray-900 mb-3
          ">
            No overdue tasks 🎉
          </h3>

        </div>

      ) : (

        <div className="grid gap-5">

          {overdueTodos.map((todo) => (

            <TodoCard
              key={todo._id}
              task={todo}
            />

          ))}

        </div>

      )}

    </div>

  );
}

export default OverdueTasks;