import { useEffect } from "react";

import {
  CheckCircle2,
} from "lucide-react";

import { useDispatch, useSelector }
from "react-redux";

import TodoCard
from "../../components/todo/TodoCard";

import {
  fetchTodos,
} from "../../features/auth/todos/todoSlice";


function CompletedTasks() {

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


  const completedTodos =
    todos.filter(
      (todo) => todo.completed
    );


  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <p className="
          text-sm text-gray-500 mb-2
        ">
          Productivity
        </p>

        <h1 className="
          text-4xl font-bold
          tracking-tight text-gray-900
        ">
          Completed Tasks
        </h1>

      </div>


      {/* STATS */}

      <div className="
        bg-white border border-gray-200
        rounded-3xl p-6 shadow-sm
      ">

        <div className="
          flex items-center gap-4
        ">

          <div className="
            w-12 h-12 rounded-2xl
            bg-green-100
            flex items-center justify-center
          ">

            <CheckCircle2
              size={22}
              className="text-green-600"
            />

          </div>

          <div>

            <p className="
              text-sm text-gray-500
            ">
              Completed Tasks
            </p>

            <h2 className="
              text-3xl font-bold
              text-green-600
            ">
              {completedTodos.length}
            </h2>

          </div>

        </div>

      </div>


      {/* TASKS */}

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

      ) : completedTodos.length === 0 ? (

        <div className="
          bg-white border border-dashed
          border-gray-300 rounded-3xl
          p-16 text-center shadow-sm
        ">

          <h3 className="
            text-2xl font-semibold
            text-gray-900 mb-3
          ">
            No completed tasks
          </h3>

        </div>

      ) : (

        <div className="grid gap-5">

          {completedTodos.map((todo) => (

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

export default CompletedTasks;