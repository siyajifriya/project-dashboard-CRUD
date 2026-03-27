import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'
import { Paper, Typography } from '@mui/material'

export default function Column({ id, title, tasks }) {

  const { setNodeRef } = useDroppable({
    id
  })

  // 🎨 Column color logic
  const getColor = (title) => {
    switch (title) {
      case "Need to Do":
        return "#e3f2fd"
      case "In Progress":
        return "#fff3e0"
      case "Need for Test":
        return "#ede7f6"
      case "Completed":
        return "#e8f5e9"
      case "Re-open":
        return "#ffebee"
      default:
        return "#f4f5f7"
    }
  }

  const columnTasks = tasks.filter(task => task.status === title)

  return (
    <Paper
      ref={setNodeRef}
      sx={{
        minWidth: 260,
        maxHeight: '70vh',
        overflowY: 'auto',
        padding: 2,
        backgroundColor: getColor(title),
        borderRadius: 2
      }}
    >
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>

      {/* TASKS */}
      {columnTasks.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No tasks
        </Typography>
      ) : (
        columnTasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))
      )}
    </Paper>
  )
}