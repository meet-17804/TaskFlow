import { useEffect } from "react";

import {
  ListTodo,
} from "lucide-react";

import { useDispatch, useSelector }
from "react-redux";

import TodoCard
from "../../components/todo/TodoCard";

import {
  fetchTodos,
} from "../../features/auth/todos/todoSlice";


function Tasks() {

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


  return (

    <div className="space-y-8">

      {/* HEADER */}

      <div>

        <p className="
          text-sm text-gray-500 mb-2
        ">
          Workspace
        </p>

        <h1 className="
          text-4xl font-bold
          tracking-tight text-gray-900
        ">
          All Tasks
        </h1>

        <p className="
          text-gray-500 mt-3
          max-w-2xl
        ">
          View and manage all your tasks
          in one place.
        </p>

      </div>


      {/* STATS */}

      <div className="
        bg-white
        border border-gray-200
        rounded-3xl
        p-6
        shadow-sm
      ">

        <div className="
          flex items-center gap-4
        ">

          <div className="
            w-12 h-12
            rounded-2xl
            bg-gray-100
            flex items-center justify-center
          ">

            <ListTodo
              size={22}
              className="text-gray-700"
            />

          </div>

          <div>

            <p className="
              text-sm text-gray-500
            ">
              Total Tasks
            </p>

            <h2 className="
              text-3xl font-bold
              text-gray-900
            ">
              {todos.length}
            </h2>

          </div>

        </div>

      </div>


      {/* TASK LIST */}

      {isLoading ? (

        <div className="grid gap-5">

          {[1,2,3].map((item) => (

            <div
              key={item}
              className="
                h-32
                rounded-3xl
                bg-gray-200
                animate-pulse
              "
            />

          ))}

        </div>

      ) : todos.length === 0 ? (

        <div className="
          bg-white
          border border-dashed
          border-gray-300
          rounded-3xl
          p-16
          text-center
          shadow-sm
        ">

          <h3 className="
            text-2xl font-semibold
            text-gray-900 mb-3
          ">
            No tasks available
          </h3>

          <p className="
            text-gray-500
          ">
            Create tasks from dashboard.
          </p>

        </div>

      ) : (

        <div className="grid gap-5">

          {todos.map((todo) => (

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

export default Tasks;