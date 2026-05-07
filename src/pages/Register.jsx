import { useState } from "react";
import axios from "axios";

function Register (){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
    e.preventDefault();

    try {
     const res = await axios.post(
       "http://localhost:5000/auth/register",
       {
         name,
         email,
         password
       }
     );
     alert("Registration successful");

      } catch (err) {
     console.log(err);
     alert("Registration failed");
   }
 };

 return (
  <div className="flex justify-center items-center h-screen">
    <form  onSubmit={handleRegister} className="bg-white p-8 rounded-xl shadow w-96">
      <h2 className="text-2xl mb-6 font-bold">Register</h2>

    <input
       type="text"
       placeholder="Name"
       className="w-full mb-4 p-2 border rounded"
       onChange={(e)=>setName(e.target.value)}
     />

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

     <button className="w-full bg-indigo-600 text-white p-2 rounded">
       Register
     </button>
     </form>
  </div>
 );
}

export default Register;