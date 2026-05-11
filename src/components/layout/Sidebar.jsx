//Dashboard

// All tasks
// Today
// Completed
// Pending
// Important
// + New Task

import {
LayoutDashboard,
CheckSquare,
Clock3,
CheckCheck,
Settings,
LogOut,
} from "lucide-react";
import {
NavLink,
useNavigate,
} from "react-router-dom";

function Sidebar() {
const navigate = useNavigate();
const logout = () => {
localStorage.removeItem("token");
navigate("/");
};
const navItem = ({ isActive }) =>
`
 flex items-center gap-3
 px-4 py-3 rounded-2xl
 transition-all
 text-sm font-medium
${
isActive
? "bg-gray-900 text-white"
: "text-gray-600 hover:bg-gray-100"
}
 `;
return (
<aside className="
 w-72
 border-r border-gray-200
 bg-white
 p-6
 flex flex-col
 ">
<div className="mb-10">
<h1 className="
 text-2xl font-bold text-gray-900
 ">
TaskFlow
</h1>
<p className="
 text-sm text-gray-500 mt-1
 ">
Productivity workspace
</p>

</div>
<nav className="space-y-2 flex-1">
<NavLink
to="/dashboard"
className={navItem}
>
<LayoutDashboard size={18} />
Dashboard
</NavLink>
<NavLink
to="/tasks"
className={navItem}
>
<CheckSquare size={18} />
Tasks
</NavLink>
<NavLink
to="/completed"
className={navItem}
>
<CheckCheck size={18} />
Completed
</NavLink>
<NavLink
to="/overdue"
className={navItem}
>
<Clock3 size={18} />
Overdue
</NavLink>
<NavLink
to="/settings"
className={navItem}
>
<Settings size={18} />
Settings
</NavLink>
</nav>

<button
onClick={logout}
className="
 mt-8
 flex items-center gap-3
 px-4 py-3 rounded-2xl
 text-red-600
 hover:bg-red-50
 transition-all
 "
>
<LogOut size={18} />
Logout
</button>
</aside>
);
}
export default Sidebar;