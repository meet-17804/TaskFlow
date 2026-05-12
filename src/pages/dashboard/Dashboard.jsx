import { useEffect } from "react";

import {
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import TodoCard from "../../components/todo/TodoCard";
import TodoForm from "../../components/todo/TodoForm";

import { fetchTodos } from "../../features/auth/todos/todoSlice";

function Dashboard() {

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


  /*
  =========================
  TASK GROUPING
  =========================
  */

  const completedTasks =
    todos.filter(
      (todo) => todo.completed
    );

  const pendingTasks =
    todos.filter(
      (todo) => !todo.completed
    );

  const overdueTasks =
    todos.filter((todo) => {

      return (
        !todo.completed &&
        new Date(todo.dueDate) < new Date()
      );

    });


  /*
  =========================
  ANALYTICS COUNTS
  =========================
  */

  const completedCount =
    completedTasks.length;

  const pendingCount =
    pendingTasks.length;

  const overdueCount =
    overdueTasks.length;


  /*
  =========================
  PRODUCTIVITY %
  =========================
  */

  const completionRate =
    todos.length > 0
      ? Math.round(
          (completedCount / todos.length) * 100
        )
      : 0;


  return (

    <div className="space-y-10">

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="
        flex flex-col lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
      ">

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
            Welcome back, Meet 👋
          </h1>

          <p className="
            text-gray-500 mt-3
            max-w-2xl leading-relaxed
          ">
            Organize your tasks,
            improve productivity,
            and stay focused on your priorities.
          </p>

        </div>


        <button className="
          bg-gray-900
          hover:bg-black
          text-white
          px-6 py-3
          rounded-2xl
          font-medium
          transition-all
          shadow-sm
        ">
          + New Task
        </button>

      </div>


      {/* =========================
          ANALYTICS GRID
      ========================= */}

      <div className="
        grid grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-5
      ">

        {/* TOTAL TASKS */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            w-12 h-12
            rounded-2xl
            bg-gray-100
            flex items-center justify-center
            mb-5
          ">

            <ListTodo
              size={22}
              className="text-gray-700"
            />

          </div>

          <p className="
            text-sm text-gray-500
          ">
            Total Tasks
          </p>

          <h2 className="
            text-4xl font-bold
            mt-3 text-gray-900
          ">
            {todos.length}
          </h2>

        </div>


        {/* COMPLETED */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            w-12 h-12
            rounded-2xl
            bg-green-100
            flex items-center justify-center
            mb-5
          ">

            <CheckCircle2
              size={22}
              className="text-green-600"
            />

          </div>

          <p className="
            text-sm text-gray-500
          ">
            Completed
          </p>

          <h2 className="
            text-4xl font-bold
            mt-3 text-green-600
          ">
            {completedCount}
          </h2>

        </div>


        {/* PENDING */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            w-12 h-12
            rounded-2xl
            bg-yellow-100
            flex items-center justify-center
            mb-5
          ">

            <Clock3
              size={22}
              className="text-yellow-600"
            />

          </div>

          <p className="
            text-sm text-gray-500
          ">
            Pending
          </p>

          <h2 className="
            text-4xl font-bold
            mt-3 text-yellow-600
          ">
            {pendingCount}
          </h2>

        </div>


        {/* PRODUCTIVITY */}

        <div className="
          bg-white
          border border-gray-200
          rounded-3xl
          p-6
          shadow-sm
        ">

          <div className="
            w-12 h-12
            rounded-2xl
            bg-indigo-100
            flex items-center justify-center
            mb-5
          ">

            <TrendingUp
              size={22}
              className="text-indigo-600"
            />

          </div>

          <p className="
            text-sm text-gray-500
          ">
            Productivity
          </p>

          <h2 className="
            text-4xl font-bold
            mt-3 text-indigo-600
          ">
            {completionRate}%
          </h2>

        </div>

      </div>


      {/* =========================
          QUICK ADD TASK
      ========================= */}

      <div className="
        bg-white
        border border-gray-200
        rounded-3xl
        p-6
        shadow-sm
      ">

        <div className="mb-6">

          <h3 className="
            text-xl font-semibold
            text-gray-900
          ">
            Quick Add Task
          </h3>

          <p className="
            text-sm text-gray-500
            mt-1
          ">
            Create and organize tasks quickly.
          </p>

        </div>

        <TodoForm />

      </div>


      {/* =========================
          OVERDUE TASKS
      ========================= */}

      {!isLoading && overdueCount > 0 && (

        <div className="space-y-5">

          <div className="
            flex items-center gap-3
          ">

            <AlertCircle
              size={24}
              className="text-red-600"
            />

            <div>

              <h2 className="
                text-2xl font-bold
                text-red-600
              ">
                Overdue Tasks
              </h2>

              <p className="
                text-sm text-gray-500 mt-1
              ">
                Tasks requiring immediate attention.
              </p>

            </div>

          </div>


          <div className="grid gap-5">

            {overdueTasks.map((todo) => (

              <TodoCard
                key={todo._id}
                task={todo}
              />

            ))}

          </div>

        </div>

      )}


      {/* =========================
          PENDING TASKS
      ========================= */}

      <div className="space-y-5">

        <div>

          <h2 className="
            text-2xl font-bold
            text-gray-900
          ">
            Pending Tasks
          </h2>

          <p className="
            text-sm text-gray-500 mt-1
          ">
            Tasks currently in progress.
          </p>

        </div>


        {isLoading ? (

          <div className="grid gap-5">

          {[1, 2, 3].map((item) => (

          <div
           key={item}
           className="
           bg-white
           border
           border-gray-200
           rounded-3xl
            p-6
            animate-pulse
           "
           >

         <div
          className="
          h-5
          w-1/3
          bg-gray-200
          rounded-lg
          mb-4
         "
         />

         <div
         className="
          h-4
          w-1/2
          bg-gray-100
          rounded-lg
         "
         />

       </div>

        ))}

       </div>

        ) : pendingCount === 0 ? (

          <div className="
            bg-white
            border border-dashed
            border-gray-300
            rounded-3xl
            p-14
            text-center
            shadow-sm
          ">

            <h3 className="
              text-2xl font-semibold
              text-gray-900 mb-3
            ">
              No pending tasks 🎉
            </h3>

            <p className="
              text-gray-500
              max-w-md mx-auto
            ">
              Everything is completed.
              Great productivity today.
            </p>

          </div>

        ) : (

          <div className="grid gap-5">

            {pendingTasks.map((todo) => (

              <TodoCard
                key={todo._id}
                task={todo}
              />

            ))}

          </div>

        )}

      </div>


      {/* =========================
          COMPLETED TASKS
      ========================= */}

      {!isLoading && completedCount > 0 && (

        <div className="space-y-5">

          <div>

            <h2 className="
              text-2xl font-bold
              text-gray-900
            ">
              Completed Tasks
            </h2>

            <p className="
              text-sm text-gray-500 mt-1
            ">
              Successfully finished tasks.
            </p>

          </div>


          <div className="grid gap-5">

            {completedTasks.map((todo) => (

              <TodoCard
                key={todo._id}
                task={todo}
              />

            ))}

          </div>

        </div>

      )}

    </div>

  );
}

export default Dashboard;