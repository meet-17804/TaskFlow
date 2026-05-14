import { useEffect } from "react";
import { useState } from "react";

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
  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  const [sortBy, setSortBy] = useState("newest");

  const [viewMode, setViewMode] = useState("list");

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
FILTER TODOS
=========================
*/

const filteredTodos = todos.filter((todo) => {

  /*
  SEARCH FILTER
  */

  const matchesSearch =
    todo.task
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      );


  /*
  STATUS FILTER
  */

  if (filter === "completed") {

    return (
      matchesSearch &&
      todo.completed
    );

  }

  if (filter === "pending") {

    return (
      matchesSearch &&
      !todo.completed
    );

  }

  if (filter === "high") {

    return (
      matchesSearch &&
      todo.priority === "High"
    );

  }

  return matchesSearch;

});


/*
=========================
SORT TODOS
=========================
*/

const sortedTodos = [...filteredTodos]
.sort((a, b) => {
 

  /*
  NEWEST FIRST
  */

  if (sortBy === "newest") {

    return (
      new Date(b.createdAt)
      -
      new Date(a.createdAt)
    );

  }


  /*
  OLDEST FIRST
  */

  if (sortBy === "oldest") {

    return (
      new Date(a.createdAt)
      -
      new Date(b.createdAt)
    );

  }


  /*
  PRIORITY SORT
  */

  if (sortBy === "priority") {

    const priorityOrder = {

      High: 3,

      Medium: 2,

      Low: 1,

    };

    return (
      priorityOrder[b.priority]
      -
      priorityOrder[a.priority]
    );

  }


  /*
  DUE DATE SORT
  */

  if (sortBy === "dueDate") {

    return (
      new Date(a.dueDate)
      -
      new Date(b.dueDate)
    );

  }

  return 0;

 });

/*
=========================
KANBAN GROUPS
=========================
*/

const pendingColumn =
  sortedTodos.filter(

    (todo) =>

      todo.status === "Pending"

      ||

      (
        !todo.status &&
        !todo.completed
      )

);


const progressColumn =
  sortedTodos.filter(

    (todo) =>

      todo.status ===
      "In Progress"

);


const completedColumn =
  sortedTodos.filter(

    (todo) =>

      todo.status ===
      "Completed"

      ||

      (
        !todo.status &&
        todo.completed
      )

);


 /*
  =========================
  TASK GROUPING
  =========================
  */

  const completedTasks =
    sortedTodos.filter(
      (todo) => todo.completed
    );

  const pendingTasks =
    sortedTodos.filter(
      (todo) => !todo.completed
    );

  const overdueTasks =
    sortedTodos.filter((todo) => {

      return (
        !todo.completed &&
        new Date(todo.dueDate) < new Date()
      );

    })

 

  /*
  =========================
  ANALYTICS COUNTS
  =========================
  */

  const completedCount =
    completedTasks.length;
  
  const totalVisibleTasks =
   sortedTodos.length;  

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

<div className="space-y-3">
  <button

    onClick={() =>
      setViewMode("list")
    }

    className={`
      px-5
      py-2.5
      rounded-2xl
      text-sm
      font-medium
      transition-all

      ${
        viewMode === "list"

        ? "bg-indigo-600 text-white"

        : "bg-white border border-gray-200 text-gray-600"
      }
    `}
  >

    List View

  </button>


  <button

    onClick={() =>
      setViewMode("kanban")
    }

    className={`
      px-5
      py-2.5
      rounded-2xl
      text-sm
      font-medium
      transition-all

      ${
        viewMode === "kanban"

        ? "bg-indigo-600 text-white"

        : "bg-white border border-gray-200 text-gray-600"
      }
    `}
  >

    Board View

  </button>
      <div className="
      flex items-center
      gap-3
      mb-8
     ">
    </div>  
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

 {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="
        flex flex-col lg:flex-row
        lg:items-center
        lg:justify-between
        gap-6
       ">

        <div className="
  flex flex-col
  lg:flex-row
  gap-4
  items-start
  lg:items-center
  justify-between
  mb-8
">

  {/* SEARCH */}

  <div className="w-full lg:max-w-md">

    <input

      type="text"

      placeholder="Search tasks..."

      value={search}

      onChange={(e) =>
        setSearch(e.target.value)
      }

      className="
        w-full
        rounded-2xl
        border
        border-gray-200
        bg-white
        px-5
        py-3
        text-sm
        shadow-sm
        focus:outline-none
        focus:ring-2
        focus:ring-indigo-500
      "
    />

  </div>

  <div className="
  flex flex-wrap
  gap-3
  mb-8
">

  {[
    "all",
    "pending",
    "completed",
    "high",
  ].map((item) => (

    <button

      key={
  item === "all"
    ? "All Tasks"

  : item === "pending"
    ? "Pending"

  : item === "completed"
    ? "Completed"

  : "High Priority"
}

      onClick={() =>
        setFilter(item)
      }

      className={`
        px-5
        py-2.5
        rounded-2xl
        text-sm
        font-medium
        transition-all

        ${
          filter === item

          ? "bg-indigo-600 text-white shadow-md"

          : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
        }
      `}
    >

      {item}

    </button>

  ))}

</div>
<div className="
  flex items-center
  justify-between
  mb-8
">

  {/* TASK COUNT */}

  <p className="
    text-sm
    text-gray-500
  ">

    Showing

    <span className="
      font-semibold
      text-gray-900
      mx-1
    ">

      {sortedTodos.length}

    </span>

    tasks

  </p>


  {/* ACTIVE FILTER */}

  <div className="
    text-xs
    px-3
    py-1
    rounded-full
    bg-indigo-100
    text-indigo-700
    font-medium
  ">

    Active Filter:
    {" "}
    {filter}

  </div>

</div>


  {/* SORT */}

  <select

    value={sortBy}

    onChange={(e) =>
      setSortBy(e.target.value)
    }

    className="
      rounded-2xl
      border
      border-gray-200
      bg-white
      px-4
      py-3
      text-sm
      font-medium
      shadow-sm
      focus:outline-none
      focus:ring-2
      focus:ring-indigo-500
    "
  >

    <option value="newest">
      Newest
    </option>

    <option value="oldest">
      Oldest
    </option>

    <option value="priority">
      Priority
    </option>

    <option value="dueDate">
      Due Date
    </option>

  </select>

</div>

        

        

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
            {totalVisibleTasks}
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
      
      
      {!isLoading && overdueCount > 0 &&  (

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

      {filter !== "completed" && (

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


        {isLoading ? filter !== "completed" &&  (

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
      )}


      {/* =========================
          COMPLETED TASKS
      ========================= */}

      {!isLoading && completedCount > 0 && filter !== "pending" && (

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
  
    

      <div className="
  grid
  grid-cols-1
  lg:grid-cols-3
  gap-6
  mt-10
">

  {/* PENDING */}

  <div className="
    bg-gray-50
    rounded-3xl
    p-5
  ">

    <div className="
      flex items-center
      justify-between
      mb-5
    ">

      <h2 className="
        font-bold
        text-lg
      ">
        Pending
      </h2>

      <span className="
        text-sm
        text-gray-500
      ">
        {pendingColumn.length}
      </span>

    </div>

    <div className="space-y-4">

      {pendingColumn.map((todo) => (

        <TodoCard

          key={todo._id}

          task={todo}

        />

      ))}

    </div>

  </div>


  {/* IN PROGRESS */}

  <div className="
    bg-blue-50
    rounded-3xl
    p-5
  ">

    <div className="
      flex items-center
      justify-between
      mb-5
    ">

      <h2 className="
        font-bold
        text-lg
      ">
        In Progress
      </h2>

      <span className="
        text-sm
        text-gray-500
      ">
        {progressColumn.length}
      </span>

    </div>

    <div className="space-y-4">

      {progressColumn.map((todo) => (

        <TodoCard

          key={todo._id}

          task={todo}

        />

      ))}

    </div>

  </div>


  {/* COMPLETED */}

  <div className="
    bg-green-50
    rounded-3xl
    p-5
  ">

    <div className="
      flex items-center
      justify-between
      mb-5
    ">

      <h2 className="
        font-bold
        text-lg
      ">
        Completed
      </h2>

      <span className="
        text-sm
        text-gray-500
      ">
        {completedColumn.length}
      </span>

    </div>

      </div>
    <div className="space-y-4">

      {completedColumn.map((todo) => (

        <TodoCard

          key={todo._id}

          task={todo}

        />

      ))}

    </div>
  </div>
</div>
    
);
}


export default Dashboard;