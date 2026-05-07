import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";

import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../features/auth/authSlice";

function Login() {

 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");

 const dispatch = useDispatch();
 const handleLogin = async (e) => {
   e.preventDefault();
   dispatch(loginStart());

   try {
     const res = await axios.post("http://localhost:5000/auth/login", {
       email,
       password
     });

     dispatch(loginSuccess(res.data.token));

     // save token
     localStorage.setItem("token", res.data.token);

     alert("Login successful");

   } catch (err) {
     dispatch(loginFailure(err.message));
     alert("Login failed");
   }
 };

 return (
  <div className="flex justify-center items-center h-screen">

   <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow w-96">

     <h2 className="text-2xl mb-6 font-bold">Login</h2>

     <input
       type="email"
       placeholder="Email"
       className="w-full mb-4 p-2 border rounded"
       onChange={(e)=>setEmail(e.target.value)}
     />

     <input
       type="password"
       placeholder="Password"
       className="w-full mb-4 p-2 border rounded"
       onChange={(e)=>setPassword(e.target.value)}
     />

     <button type="submit" className="w-full bg-indigo-600 text-white p-2 rounded">
       Login
     </button>

   </form>

  </div>
 );
}

export default Login;