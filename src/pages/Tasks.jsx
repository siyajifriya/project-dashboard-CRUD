import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask } from "../features/tasks/taskSlice";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  MenuItem
} from "@mui/material";
import { useForm } from "react-hook-form";

export default function Tasks() {
  const tasks = useSelector((state) => state.tasks);
  const projects = useSelector((state) => state.projects);

  const dispatch = useDispatch();

  // ✅ default values (VERY IMPORTANT)
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      description: "",
      status: "todo",
      projectId: ""
    }
  });

  const onSubmit = (data) => {
    dispatch(addTask(data));

    // ✅ FULL RESET (fix your issue)
    reset({
      title: "",
      description: "",
      status: "todo",
      projectId: ""
    });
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
        Tasks
      </Typography>

      {/* FORM */}
      <Paper sx={{ padding: 3 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          
          {/* TITLE */}
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("title")}
          />

          {/* DESCRIPTION */}
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("description")}
          />

          {/* PROJECT SELECT */}
          <TextField
            select
            label="Project"
            fullWidth
            margin="normal"
            defaultValue=""
            {...register("projectId")}
          >
            {projects.map((project) => (
              <MenuItem key={project.id} value={project.id}>
                {project.title}
              </MenuItem>
            ))}
          </TextField>

          {/* STATUS SELECT */}
          <TextField
            select
            label="Status"
            fullWidth
            margin="normal"
            defaultValue="todo"
            {...register("status")}
          >
            <MenuItem value="todo">Need to Do</MenuItem>
            <MenuItem value="inprogress">In Progress</MenuItem>
            <MenuItem value="testing">Need for Test</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="reopen">Re-open</MenuItem>
          </TextField>

          <Button
            variant="contained"
            type="submit"
            fullWidth
            sx={{ mt: 2 }}
          >
            Add Task
          </Button>
        </form>
      </Paper>

      {/* TASK LIST */}
      <Box sx={{ mt: 3 }}>
        {tasks.length === 0 ? (
          <Typography>No tasks yet</Typography>
        ) : (
          tasks.map((task) => {
            const project = projects.find(
              (p) => p.id === task.projectId
            );

            return (
              <Paper
                key={task.id}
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
                    {task.title}
                  </Typography>

                  <Typography variant="body2">
                    {task.description}
                  </Typography>

                  <Typography variant="caption" display="block">
                    Status: {task.status}
                  </Typography>

                  <Typography variant="caption" display="block">
                    Project: {project ? project.title : "None"}
                  </Typography>
                </Box>

                <Button
                  color="error"
                  onClick={() =>
                    dispatch(deleteTask(task.id))
                  }
                >
                  Delete
                </Button>
              </Paper>
            );
          })
        )}
      </Box>
    </Box>
  );
}