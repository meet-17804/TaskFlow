import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Register from  "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "../src/components/common/ProtectedRoute";

function App(){

 return(
  <BrowserRouter>

   <Routes>
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />

    <Route
     path="/"
     element={
       <ProtectedRoute>
         <Dashboard/>
       </ProtectedRoute>
     }
    />

   </Routes>

  </BrowserRouter>
 )

}

export default App;