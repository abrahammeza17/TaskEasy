
function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        Todavía no tienes tareas. ¡Añade la primera!
      </p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div className="task-info">
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <span className="status">
              {task.status || "Pendiente"}
            </span>

            <span className="priority">
              Prioridad: {task.priority || "Media"}
            </span>
          </div>

          <div className="task-actions">
            <button onClick={() => onToggle(task)}>
              {task.status === "Completada"
                ? "Reabrir"
                : "Completar"}
            </button>

            <button onClick={() => onEdit(task)}>
              Editar
            </button>

            <button
              className="delete-button"
              onClick={() => onDelete(task._id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
