import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const handleLogout = () =>{
    dispatch(logout());
  };
 return (
  <nav className="bg-white shadow p-4 flex justify-between items-center">

    <h1 className="text-2xl font-bold">
       TaskFlow
    </h1>

    <input
      type="text"
      placeholder="Search tasks..."
      className="border rounded-lg px-4 py-2"
    />

    <button
     onClick={handleLogout}
     className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
      Logout
    </button>

  </nav>
 )
}

export default Navbar;