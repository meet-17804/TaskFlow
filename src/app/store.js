import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import todoReducer from "../features/auth/todos/todoSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    todos: todoReducer,
  },
});