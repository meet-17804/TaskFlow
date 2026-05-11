import axios from "axios";

const API = axios.create({
  baseURL:
    "https://task-manager-api-rt4u.onrender.com",
});


// REQUEST INTERCEPTOR
API.interceptors.request.use(
  (req) => {

    const token =
      localStorage.getItem("token");

    if (token) {
      console.log(
      localStorage.getItem("token")
     );

      req.headers.Authorization =
        `Bearer ${token}`;
    }

    return req;
  },

  (error) => Promise.reject(error)
);

export default API;