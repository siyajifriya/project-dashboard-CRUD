import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = [];

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    addProject: (state, action) => {
      state.push({
        ...action.payload,
        id: uuidv4()
      });
    },
    deleteProject: (state, action) => {
      return state.filter(
        (project) => project.id !== action.payload
      );
    }
  }
});

export const { addProject, deleteProject } = projectSlice.actions;
export default projectSlice.reducer;