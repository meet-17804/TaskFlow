import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../../features/auth/authSlice";

import Button from "../../components/UI/button";
import Input from "../../components/UI/Input"

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token, isLoading, error } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    dispatch(loginStart());

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        {
          email,
          password,
        }
      );

      dispatch(loginSuccess(res.data.token));

      navigate("/dashboard");

    } catch (err) {
      dispatch(
        loginFailure("Invalid email or password")
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa] grid lg:grid-cols-2">

      <div className="hidden lg:flex flex-col justify-between bg-[#111827] text-white p-14">

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center font-bold text-lg">
            T
          </div>

          <span className="text-xl font-semibold">
            TaskFlow
          </span>
        </div>

        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6 max-w-xl">
            Organize tasks with focus and clarity.
          </h1>

          <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
            A calm, modern productivity workspace inspired by Notion and Linear.
          </p>
        </div>

      </div>

      <div className="flex items-center justify-center p-8">

        <div className="w-full max-w-md bg-white border border-gray-200 rounded-[28px] shadow-sm p-10">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back
            </h2>

            <p className="text-gray-500">
              Login to continue to your workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <Input
              label="Email"
              type="email"
              placeholder="meet@example.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            {error && (
              <div className="rounded-2xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>

          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Don’t have an account? {" "}

            <Link
              to="/register"
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Register
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;