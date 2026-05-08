import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

import TodoCard from "../components/todo/TodoCard";
import TodoForm from "../components/todo/TodoForm";

import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../features/auth/todos/todoSlice";


import { useEffect } from "react";

function Dashboard() {

  const dispatch = useDispatch();

  const { todos, isLoading } = useSelector(
    (state) => state.todos
  );

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8 overflow-hidden">

          <div className="max-w-7xl mx-auto">

            <div className="flex items-center justify-between mb-10">

              <div>
                <p className="text-sm text-gray-500 mb-2">
                  Workspace
                </p>

                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                  Welcome back, Meet 👋
                </h1>
              </div>

              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl font-medium transition-all">
                + New Task
              </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <p className="text-sm text-gray-500">
                  Total Tasks
                </p>

                <h2 className="text-4xl font-bold mt-3 text-gray-900">
                  {todos.length}
                </h2>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <p className="text-sm text-gray-500">
                  Productivity
                </p>

                <h2 className="text-4xl font-bold mt-3 text-indigo-600">
                  82%
                </h2>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                <p className="text-sm text-gray-500">
                  Completed
                </p>

                <h2 className="text-4xl font-bold mt-3 text-green-600">
                  18
                </h2>
              </div>

            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-8 shadow-sm">
              <TodoForm />
            </div>

            {isLoading ? (
              <div className="grid gap-5">
                {[1,2,3].map((item) => (
                  <div
                    key={item}
                    className="h-28 rounded-3xl bg-gray-200 animate-pulse"
                  />
                ))}
              </div>
            ) : todos.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-16 text-center shadow-sm">

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  No tasks yet
                </h3>

                <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
                  Start by creating your first task and organizing your workflow.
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

        </main>

      </div>

    </div>
  );
}

export default Dashboard;