import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../../../services/api";

const initialState = {

  todos: [],

  isLoading: false,

  error: null,

};


/*
=========================
FETCH TODOS
=========================
*/

export const fetchTodos = createAsyncThunk(

  "todos/fetchTodos",

  async () => {

    const res =
      await API.get("/api/todos");

    return res.data;

  }

);


/*
=========================
CREATE TODO
=========================
*/

export const createTodo = createAsyncThunk(

  "todos/createTodo",

  async (newTodo) => {

    const res =
      await API.post(

        "/api/todos",

        newTodo

      );

    return res.data;

  }

);


/*
=========================
DELETE TODO
=========================
*/

export const deleteTodo = createAsyncThunk(

  "todos/deleteTodo",

  async (id) => {

    await API.delete(
      `/api/todos/${id}`
    );

    return id;

  }

);


/*
=========================
UPDATE TODO
=========================
*/

export const updateTodo = createAsyncThunk(

  "todos/updateTodo",

  async ({ id, updatedData }) => {

    const res =
      await API.put(

        `/api/todos/${id}`,

        updatedData

      );

    return res.data;

  }

);


/*
=========================
TOGGLE TODO
=========================
*/

export const toggleTodo = createAsyncThunk(

  "todos/toggleTodo",

  async (id) => {

    const res =
      await API.patch(

        `/api/todos/${id}/toggle`

      );

    return res.data;

  }

);


/*
=========================
SLICE
=========================
*/

const todoSlice = createSlice({

  name: "todos",

  initialState,

  reducers: {},

  extraReducers: (builder) => {

    builder


/*
=========================
FETCH TODOS
=========================
*/

.addCase(fetchTodos.pending,
(state) => {

  state.isLoading = true;

})


.addCase(fetchTodos.fulfilled,
(state, action) => {

  state.isLoading = false;

  state.todos =
    action.payload.todos;

})


.addCase(fetchTodos.rejected,
(state, action) => {

  state.isLoading = false;

  state.error =
    action.error.message;

})


/*
=========================
CREATE TODO
=========================
*/


.addCase(createTodo.fulfilled,
(state, action) => {

  state.todos.push(
    action.payload.todo
  );

})


/*
=========================
DELETE TODO
=========================
*/
.addCase(deleteTodo.pending,
(state, action) => {

  state.todos =
    state.todos.filter(

      (todo) =>

        todo._id !==
        action.meta.arg

    );

})

.addCase(deleteTodo.fulfilled,
(state, action) => {

  state.todos =
    state.todos.filter(

      (todo) =>

        todo._id !==
        action.payload

    );

})


/*
=========================
UPDATE TODO
=========================
*/

.addCase(updateTodo.fulfilled,
(state, action) => {

  state.todos =
    state.todos.map((todo) => {

      if (!todo) return todo;

      return todo._id ===
        action.payload.updated._id

          ? action.payload.updated

          : todo;

    });

})


/*
=========================
TOGGLE TODO
=========================
*/
.addCase(toggleTodo.pending,
(state, action) => {

  const todo =
    state.todos.find(

      (item) =>

        item._id ===
        action.meta.arg

    );

  if (todo) {

    todo.completed =
      !todo.completed;

  }

})

.addCase(toggleTodo.fulfilled,
(state, action) => {

  state.todos =
    state.todos.map((todo) =>

      todo._id ===
      action.payload.todo._id

        ? action.payload.todo

        : todo

    );

});

}});

export default todoSlice.reducer;