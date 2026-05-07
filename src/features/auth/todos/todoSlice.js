import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../../services/api";
const initialState = {
  todos: [],
  isLoading: false,
  error: null,
};


export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async () => {
    const res = await API.get("/todos");
    return res.data;
  }
);

export const createTodo = createAsyncThunk(
  "todos/createTodo",
  async (newTodo) => {
    const res = await API.post("/todos", newTodo);
    return res.data;
  }
);

export const deleteTodo = createAsyncThunk(
  "todos/deleteTodo",
  async (id) => {
    await API.delete(`/todos/${id}`);
    return id;
  }
);

export const updateTodo = createAsyncThunk(
  "todos/updateTodo",
  async ({ id, updatedData }) => {
    const res = await API.put(`/todos/${id}`, updatedData);
    return res.data;
  }
);

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
.addCase(fetchTodos.pending, (state) => {
  state.isLoading = true;
})
.addCase(fetchTodos.fulfilled, (state, action) => {
  state.isLoading = false;
  state.todos = action.payload;
})
.addCase(fetchTodos.rejected, (state, action) => {
  state.isLoading = false;
  state.error = action.error.message;
});
builder.addCase(createTodo.fulfilled, (state, action) => {
  state.todos.push(action.payload);
});
builder.addCase(deleteTodo.fulfilled, (state, action) => {
  state.todos = state.todos.filter(todo => todo._id !== action.payload);
});
builder.addCase(updateTodo.fulfilled, (state, action) => {
  const index = state.todos.findIndex(
    (todo) => todo._id === action.payload._id
  );
  state.todos[index] = action.payload;
});
  }});

export default todoSlice.reducer;