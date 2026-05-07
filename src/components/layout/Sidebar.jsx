//Dashboard

// All tasks
// Today
// Completed
// Pending
// Important
// + New Task

function Sidebar(){
 return(
   <aside className="w-64 bg-white shadow min-h-screen p-6">

      <ul className="space-y-6">

        <li>All Tasks</li>

        <li>Today</li>

        <li>Completed</li>

        <li>Pending</li>

      </ul>

      <button className="mt-8 bg-indigo-600 text-white px-4 py-2 rounded-lg">
         + New Task
      </button>

   </aside>
 )
}

export default Sidebar;