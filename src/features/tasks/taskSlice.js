import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = [];

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.push({
        ...action.payload,
        status: action.payload.status || "todo",
        id: uuidv4()
      });
    },
    deleteTask: (state, action) => {
      return state.filter(
        (task) => task.id !== action.payload
      );
    }
  }
});

export const { addTask, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;