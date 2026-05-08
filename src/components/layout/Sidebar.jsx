//Dashboard

// All tasks
// Today
// Completed
// Pending
// Important
// + New Task

import { NavLink } from "react-router-dom";
import Button from "../../UI/button";

const links = [
  {
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    label: "All Tasks",
    path: "/dashboard",
  },
  {
    label: "Completed",
    path: "/dashboard",
  },
  {
    label: "Settings",
    path: "/dashboard",
  },
];

function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-72 border-r border-gray-200 bg-white min-h-screen p-6">

      <div className="flex items-center gap-3 mb-8 px-2">

        <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
          T
        </div>

        <div>
          <h1 className="font-semibold text-gray-900">
            TaskFlow
          </h1>

          <p className="text-xs text-gray-500">
            Productivity Workspace
          </p>
        </div>

      </div>

      <button className="bg-indigo-600 hover:bg-indigo-700 transition-all text-white py-3 rounded-2xl font-medium mb-8">
        + Create Task
      </button>

      <nav className="space-y-2">

        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            className={({ isActive }) =>
              `
              flex items-center px-4 py-3 rounded-2xl text-sm font-medium transition-all
              ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }
            `
            }
          >
            {link.label}
          </NavLink>
        ))}

      </nav>

      <div className="mt-auto rounded-3xl bg-gray-100 p-5 border border-gray-200">

        <h3 className="font-semibold text-gray-900 mb-2">
          Upgrade Workspace
        </h3>

        <p className="text-sm text-gray-500 mb-4 leading-relaxed">
          Unlock advanced productivity analytics and collaboration.
        </p>

        <Button className="w-full">
          Upgrade
        </Button>

      </div>

    </aside>
  );
}

export default Sidebar;