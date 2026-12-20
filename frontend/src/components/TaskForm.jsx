
import { useState, useEffect } from "react";

function TaskForm({ onSave, editingTask, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Media");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority || "Media");
    } else {
      setTitle("");
      setDescription("");
      setPriority("Media");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    onSave({
      title,
      description,
      priority
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Editar tarea" : "Nueva tarea"}</h2>

      <input
        type="text"
        placeholder="Título de la tarea"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Descripción de la tarea"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="Baja">Prioridad baja</option>
        <option value="Media">Prioridad media</option>
        <option value="Alta">Prioridad alta</option>
      </select>

      <div className="form-buttons">
        <button type="submit" className="primary-button">
          {editingTask ? "Guardar cambios" : "Añadir tarea"}
        </button>

        {editingTask && (
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
