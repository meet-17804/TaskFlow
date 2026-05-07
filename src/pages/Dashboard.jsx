import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import TodoCard from "../components/todo/TodoCard";
import TodoForm from "../components/todo/TodoForm";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../features/auth/todos/todoSlice";
import { useEffect } from "react";

function Dashboard() {

  const dispatch = useDispatch();
  const { todos, isLoading } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (isLoading) {
  return (
    <div className="p-8 space-y-4">
      <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-24 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-24 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );
}

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8 bg-gray-100">

          <h1 className="text-3xl font-bold mb-8">
            Welcome Meet 👋
          </h1>
          <TodoForm />

          <div className="grid gap-6">
            {todos.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">
               No tasks yet. Create your first task 🚀
            </p>
            ) : (
             todos.map((todo) => (
             <TodoCard key={todo._id} task={todo} />
            ))
           )}
          </div>

        </main>
      </div>
    </>
  );
}

export default Dashboard;