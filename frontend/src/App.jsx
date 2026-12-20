
import { useState, useEffect } from "react";
import api from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Obtener las tareas
  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
      setError("");
    } catch (error) {
      setError("No se pudieron cargar las tareas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Crear o editar
  const saveTask = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
        setEditingTask(null);
      } else {
        await api.post("/tasks", taskData);
      }

      await fetchTasks();
    } catch (error) {
      setError("Error al guardar la tarea.");
    }
  };

  // Eliminar
  const deleteTask = async (id) => {
    if (!window.confirm("¿Quieres eliminar esta tarea?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (error) {
      setError("Error al eliminar la tarea.");
    }
  };

  // Cambiar estado
  const toggleTask = async (task) => {
    try {
      const newStatus =
        task.status === "Completada" ? "Pendiente" : "Completada";

      await api.put(`/tasks/${task._id}`, {
        status: newStatus
      });

      await fetchTasks();
    } catch (error) {
      setError("Error al cambiar el estado.");
    }
  };

  const completedTasks = tasks.filter(
    task => task.status === "Completada"
  ).length;

  return (
    <main className="container">

      <header className="header">
        <h1>TaskEasy</h1>
        <p>Organiza tus tareas de forma sencilla.</p>
      </header>

      <section className="summary">
        <div className="summary-card">
          <h2>{tasks.length}</h2>
          <p>Total de tareas</p>
        </div>

        <div className="summary-card">
          <h2>{completedTasks}</h2>
          <p>Completadas</p>
        </div>

        <div className="summary-card">
          <h2>{tasks.length - completedTasks}</h2>
          <p>Pendientes</p>
        </div>
      </section>

      <TaskForm
        onSave={saveTask}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      <section className="tasks-section">
        <h2>Mis tareas</h2>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>Cargando tareas...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        )}
      </section>

    </main>
  );
}

export default App;
