import { useSelector } from 'react-redux'
import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  MenuItem,
  Select
} from '@mui/material'

const columns = [
  { id: 'todo', title: 'Need to Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'testing', title: 'Need for Test' },
  { id: 'completed', title: 'Completed' },
  { id: 'reopen', title: 'Re-open' }
]

export default function Dashboard() {
  const tasks = useSelector(state => state.tasks)
  const projects = useSelector(state => state.projects)

  const [selectedProject, setSelectedProject] = useState('')

  // FILTER TASKS BY PROJECT
  const filteredTasks = selectedProject
    ? tasks.filter(t => t.projectId === selectedProject)
    : tasks

  return (
    <Box p={3}>
      {/* TITLE */}
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {/* PROJECT FILTER */}
      <Select
        value={selectedProject}
        onChange={(e) => setSelectedProject(e.target.value)}
        displayEmpty
        sx={{ mb: 3, minWidth: 200 }}
      >
        <MenuItem value="">All Projects</MenuItem>

        {projects.map(project => (
          <MenuItem key={project.id} value={project.id}>
            {project.title}
          </MenuItem>
        ))}
      </Select>

      {/* KANBAN BOARD */}
      <Box
        display="flex"
        gap={2}
        sx={{
          overflowX: 'auto',
          pb: 2
        }}
      >
        {columns.map(column => {
          const columnTasks = filteredTasks.filter(
            task => task.status === column.id
          )

          return (
            <Paper
              key={column.id}
              sx={{
                minWidth: 260,
                p: 2,
                borderRadius: 2,
                backgroundColor: '#f5f5f5'
              }}
            >
              {/* COLUMN TITLE */}
              <Typography variant="h6" gutterBottom>
                {column.title} ({columnTasks.length})
              </Typography>

              {/* TASKS */}
              {columnTasks.length === 0 ? (
                <Typography variant="body2">
                  No tasks
                </Typography>
              ) : (
                columnTasks.map(task => (
                  <Paper
                    key={task.id}
                    sx={{
                      p: 1.5,
                      mb: 1.5,
                      borderRadius: 2,
                      backgroundColor: '#fff',
                      boxShadow: 2
                    }}
                  >
                    <Typography variant="subtitle1">
                      {task.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {task.description}
                    </Typography>
                  </Paper>
                ))
              )}
            </Paper>
          )
        })}
      </Box>
    </Box>
  )
}