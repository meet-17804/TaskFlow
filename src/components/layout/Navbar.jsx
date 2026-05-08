import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

import Button from "../../UI/button";

function Navbar() {
  const dispatch = useDispatch();

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200">

      <div className="h-16 px-6 flex items-center justify-between gap-4">

        <div className="flex-1 max-w-xl">

          <input
            type="text"
            placeholder="Search tasks..."
            className="w-full rounded-2xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm outline-none transition-all focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />

        </div>

        <div className="flex items-center gap-4">

          <div className="w-10 h-10 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-semibold">
            M
          </div>

          <Button
            variant="secondary"
            onClick={() => dispatch(logout())}
          >
            Logout
          </Button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;