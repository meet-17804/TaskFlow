/* 
  Top : Checkbox
        Task title
  Middle : Description
           Priority badge
  Bottom : Due date
           Action buttons               
*/
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, updateTodo } from "../../features/auth/todos/todoSlice";

function TodoCard({ task }) {

  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);


  const handleDelete = () => {
  if (window.confirm("Are you sure?")){
    dispatch(deleteTodo(task._id));
  }
  };

  const handleUpdate = () => {
    if (!newTitle.trim()) return;

    dispatch(updateTodo({
      id: task._id,
      updatedData: { title: newTitle }
    }));

    setIsEditing(false);
  };


  return (
    <div className="bg-white p-4 rounded shadow">

      {isEditing ? (
        <>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border p-2"
          />

          <button onClick={handleUpdate} className="ml-2 text-green-600">
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>

          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 mr-2"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="text-red-500"
          >
            Delete
          </button>
        </>
      )}

    </div>
  );
}

export default TodoCard;