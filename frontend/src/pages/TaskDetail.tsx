import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiService } from "../services/api";
import { connectWebSocket } from "../services/websocket";
import type { Task } from "../types/task";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [edit, setEdit] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("HIGH");

  useEffect(() => {
    if (id) loadTask();

    // Real-time updates
    connectWebSocket(() => {
      if (id) loadTask();
    });
  }, [id]);

  const loadTask = async () => {
    try {
      const data = await apiService.getTask(Number(id));
      setTask(data);
      setTitle(data.title);
      setDescription(data.description);
      setPriority(data.priority);
    } catch {
      setError("Failed to load task details");
    }
  };

  const handleUpdate = async () => {
    try {
      await apiService.updateTask(Number(id), {
        title,
        description,
        priority,
        dueDate: task!.dueDate,
      });
      setEdit(false);
      loadTask();
    } catch {
      setError("Failed to update task");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await apiService.deleteTask(Number(id));
      navigate("/dashboard");
    } catch {
      setError("Failed to delete task");
    }
  };

  if (error) return <ErrorMessage message={error} />;
  if (!task) return <LoadingSpinner />;

  return (
    <div className="p-10 max-w-2xl mx-auto min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">
      <button
        onClick={() => navigate("/dashboard")}
        className="mb-6 bg-gray-600 text-white px-4 py-2 rounded"
      >
        Back
      </button>

      {!edit ? (
        <>
          <h1 className="text-3xl mb-4">{task.title}</h1>

          <p className="mb-2"><strong>Description:</strong> {task.description}</p>
          <p className="mb-2"><strong>Status:</strong> {task.status}</p>
          <p className="mb-2"><strong>Priority:</strong> {task.priority}</p>
          <p className="mb-4">
            <strong>Due Date:</strong> {new Date(task.dueDate).toLocaleString()}
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => setEdit(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Edit Task
            </button>

            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete Task
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl mb-4">Edit Task</h2>

          <input
            className="border border-gray-300 p-2 w-full mb-3 rounded bg-white text-black dark:bg-gray-800 dark:text-white"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border border-gray-300 p-2 w-full mb-3 rounded bg-white text-black dark:bg-gray-800 dark:text-white"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="border border-gray-300 p-2 w-full mb-4 rounded bg-white text-black dark:bg-gray-800 dark:text-white"

            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>

          <div className="flex gap-4">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>

            <button
              onClick={() => setEdit(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskDetail;