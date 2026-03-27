import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'

const employeeSlice = createSlice({
  name: 'employees',
  initialState: [],
  reducers: {
    addEmployee: (state, action) => {
      state.push({ id: uuid(), ...action.payload })
    },
    updateEmployee: (state, action) => {
      const index = state.findIndex(e => e.id === action.payload.id)
      if (index !== -1) {
        state[index] = action.payload
      }
    },
    deleteEmployee: (state, action) => {
      return state.filter(e => e.id !== action.payload)
    }
  }
})

export const {
  addEmployee,
  updateEmployee,
  deleteEmployee
} = employeeSlice.actions

export default employeeSlice.reducer