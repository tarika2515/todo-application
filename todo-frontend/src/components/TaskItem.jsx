
function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />

      <span className={task.completed ? "completed" : ""}>
        {task.title}
      </span>

      <button onClick={() => onDeleteTask(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
