function TodoCard({task}) {

 return(
   <div className="bg-white p-5 rounded-xl shadow">

      <h2 className="text-xl font-semibold">
         {task.title}
      </h2>

      <p className="mt-2">
         Priority: {task.priority}
      </p>

      <div className="mt-4 flex gap-3">

        <button>Edit</button>

        <button>Delete</button>

      </div>

   </div>
 )

}

export default TodoCard;