import { useSelector, useDispatch } from 'react-redux'
import { addEmployee, deleteEmployee } from '../features/employees/employeeSlice'
import { TextField, Button, Box, Typography, Paper } from '@mui/material'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

/* ================= VALIDATION ================= */
const schema = yup.object({
  name: yup.string().required('Name is required'),
  position: yup.string().required('Position is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  image: yup.string().required('Image URL is required')
})

/* ================= COMPONENT ================= */
export default function Employees() {
  const employees = useSelector(state => state.employees)
  const dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  /* ================= SUBMIT ================= */
  const onSubmit = (data) => {
    // UNIQUE EMAIL CHECK
    const exists = employees.find(emp => emp.email === data.email)

    if (exists) {
      alert("Email must be unique")
      return
    }

    dispatch(addEmployee(data))
    reset()
  }

  /* ================= UI ================= */
  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        Employees
      </Typography>

      {/* FORM */}
      <Paper sx={{ padding: 3, maxWidth: 400 }}>
        <form onSubmit={handleSubmit(onSubmit)}>

          <TextField
            label="Name"
            fullWidth
            margin="normal"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Position"
            fullWidth
            margin="normal"
            {...register('position')}
            error={!!errors.position}
            helperText={errors.position?.message}
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Image URL"
            fullWidth
            margin="normal"
            {...register('image')}
            error={!!errors.image}
            helperText={errors.image?.message}
          />

          <Button
            variant="contained"
            type="submit"
            fullWidth
            sx={{ mt: 2 }}
          >
            Add Employee
          </Button>
        </form>
      </Paper>

      {/* LIST */}
      <Paper sx={{ marginTop: 3, padding: 2 }}>
        {employees.length === 0 ? (
          <Typography>No employees added yet</Typography>
        ) : (
          employees.map(emp => (
            <Box
              key={emp.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 1,
                borderBottom: '1px solid #ddd'
              }}
            >
              <Box>
                <Typography fontWeight="bold">{emp.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {emp.position}
                </Typography>
                <Typography variant="body2">
                  {emp.email}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="error"
                onClick={() => dispatch(deleteEmployee(emp.id))}
              >
                Delete
              </Button>
            </Box>
          ))
        )}
      </Paper>
    </Box>
  )
}