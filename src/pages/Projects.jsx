import { useSelector, useDispatch } from "react-redux";
import { addProject, deleteProject } from "../features/projects/projectSlice";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  MenuItem
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function Projects() {
  const employees = useSelector((state) => state.employees);
  const projects = useSelector((state) => state.projects);

  const dispatch = useDispatch();

  // ✅ FIX: default values (NO uncontrolled warning)
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      description: "",
      logo: "",
      startDate: "",
      endDate: ""
    }
  });

  // ✅ FIX: always array
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  const onSubmit = (data) => {
    dispatch(
      addProject({
        ...data,
        employees: selectedEmployees
      })
    );

    reset();
    setSelectedEmployees([]); // reset select
  };

  return (
    <Box
      sx={{
        padding: 4,
        maxWidth: 700,
        margin: "auto"
      }}
    >
      <Typography variant="h4" gutterBottom>
        Projects
      </Typography>

      {/* FORM */}
      <Paper sx={{ padding: 3 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("title")}
          />

          <TextField
            label="Description"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("description")}
          />

          <TextField
            label="Logo URL"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("logo")}
          />

          <TextField
            label="Start Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            defaultValue=""
            {...register("startDate")}
          />

          <TextField
            label="End Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            defaultValue=""
            {...register("endDate")}
          />

          {/* ✅ MULTI SELECT FIXED */}
          <TextField
            select
            label="Assign Employees"
            fullWidth
            margin="normal"
            value={selectedEmployees || []}
            onChange={(e) => setSelectedEmployees(e.target.value)}
            SelectProps={{ multiple: true }}
          >
            {employees.map((emp) => (
              <MenuItem key={emp.id} value={emp.id}>
                {emp.name}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            type="submit"
            fullWidth
            sx={{ mt: 2 }}
          >
            Add Project
          </Button>
        </form>
      </Paper>

      {/* PROJECT LIST */}
      <Box sx={{ mt: 3 }}>
        {projects.length === 0 ? (
          <Typography>No projects yet</Typography>
        ) : (
          projects.map((project) => (
            <Paper
              key={project.id}
              sx={{
                p: 2,
                mt: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <Box>
                <Typography fontWeight="bold">
                  {project.title}
                </Typography>

                <Typography variant="body2">
                  {project.description}
                </Typography>

                {project.logo && (
                  <img
                    src={project.logo}
                    alt="logo"
                    style={{
                      width: 60,
                      marginTop: 5,
                      borderRadius: 5
                    }}
                  />
                )}
              </Box>

              <Button
                color="error"
                onClick={() =>
                  dispatch(deleteProject(project.id))
                }
              >
                Delete
              </Button>
            </Paper>
          ))
        )}
      </Box>
    </Box>
  );
}