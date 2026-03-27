import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "../features/employees/employeeSlice";
import projectReducer from "../features/projects/projectSlice";
import taskReducer from "../features/tasks/taskSlice";

// ✅ Load from localStorage
const loadState = () => {
  try {
    const state = localStorage.getItem("appState");
    if (state === null) return undefined;
    return JSON.parse(state);
  } catch (err) {
    return undefined;
  }
};

// ✅ Save to localStorage
const saveState = (state) => {
  try {
    localStorage.setItem("appState", JSON.stringify(state));
  } catch (err) {}
};

const store = configureStore({
  reducer: {
    employees: employeeReducer,
    projects: projectReducer,
    tasks: taskReducer
  },
  preloadedState: loadState() // ✅ load saved data
});

// ✅ Subscribe to store changes
store.subscribe(() => {
  saveState(store.getState());
});

export default store;