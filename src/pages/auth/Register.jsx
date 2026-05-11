import { useState } from "react";
import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Button from "../../components/UI/button";
import Input from "../../components/UI/Input";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/auth/register",
        formData
      );

      navigate("/login");

    } catch (err) {
      setError("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center p-8">

      <div className="w-full max-w-md bg-white border border-gray-200 rounded-[28px] shadow-sm p-10">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create account
          </h1>

          <p className="text-gray-500">
            Start managing work beautifully.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">

          <Input
            label="Full Name"
            name="name"
            placeholder="Meet Patel"
            onChange={handleChange}
          />

          <Input
            label="Email"
            type="email"
            name="email"
            placeholder="meet@example.com"
            onChange={handleChange}
          />

          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            onChange={handleChange}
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
            {loading ? "Creating account..." : "Create Account"}
          </Button>

        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account? {" "}

          <Link
            to="/login"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;