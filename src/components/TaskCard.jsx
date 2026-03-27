import { useDraggable } from '@dnd-kit/core'
import { Paper, Typography, Box } from '@mui/material'

export default function TaskCard({ task }) {

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id
  })

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined
  }

  return (
    <Paper
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      sx={{
        padding: 2,
        marginBottom: 2,
        borderRadius: 2,
        boxShadow: 3,
        cursor: 'grab',
        backgroundColor: '#fff',
        ...style
      }}
    >
      <Typography fontWeight="bold">
        {task.title}
      </Typography>

      <Typography variant="body2" color="text.secondary">
        ETA: {task.eta}
      </Typography>

      {/* Optional image */}
      {task.images && (
        <Box mt={1}>
          <img
            src={task.images}
            alt="task"
            style={{
              width: '100%',
              borderRadius: '6px'
            }}
          />
        </Box>
      )}
    </Paper>
  )
}