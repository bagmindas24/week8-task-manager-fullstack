import { useState, useEffect } from "react";
import { DndContext, useDroppable } from "@dnd-kit/core";
import TaskCard from "../components/TaskCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task";
import { useForm } from "react-hook-form";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { connectWebSocket } from "../services/websocket";

type FormData = {
  title: string;
  description: string;
};

function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { tasks, loading, error, addTask, changeStatus, reload } = useTasks();

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("ASC");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  // WebSocket real-time updates
  useEffect(() => {
    connectWebSocket(() => reload());
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  // Search + Filter + Sort
  const filtered = tasks
    .filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) =>
      priorityFilter === "ALL" ? true : t.priority === priorityFilter
    )
    .sort((a, b) => {
      const d1 = new Date(a.dueDate).getTime();
      const d2 = new Date(b.dueDate).getTime();
      return sortOrder === "ASC" ? d1 - d2 : d2 - d1;
    });

  const todo = filtered.filter((t) => t.status === "TODO");
  const progress = filtered.filter((t) => t.status === "IN_PROGRESS");
  const done = filtered.filter((t) => t.status === "COMPLETED");

  function Column({
    id,
    title,
    list,
  }: {
    id: string;
    title: string;
    list: Task[];
  }) {
    const { setNodeRef } = useDroppable({ id });

    return (
      <div
        ref={setNodeRef}
        className="bg-gray-100 dark:bg-gray-800 p-4 rounded min-h-[400px]"
      >
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        {list.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>
    );
  }

  return (
    <div className="p-10 min-h-screen dark:text-white">
      {/* Top Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

        <button
          onClick={toggleTheme}
          className="bg-gray-800 text-white px-4 py-2 rounded"
        >
          Toggle Theme
        </button>
      </div>

      <h1 className="text-3xl mb-6">Your Tasks</h1>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <input
          className="border p-2 w-full rounded dark:bg-gray-800"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="border p-2 rounded dark:bg-gray-800"
        >
          <option value="ALL">All Priorities</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded dark:bg-gray-800"
        >
          <option value="ASC">Due Date ↑</option>
          <option value="DESC">Due Date ↓</option>
        </select>
      </div>

      {/* Create Task Form */}
      <form
        onSubmit={handleSubmit((d) => {
          addTask(d.title, d.description);
          reset();
        })}
        className="mb-6 border p-6 rounded shadow bg-white dark:bg-gray-800"
      >
        <div className="flex flex-col gap-4">
          <div>
            <input
              {...register("title", {
                required: "Title is required",
                minLength: { value: 3, message: "Min 3 characters" },
              })}
              placeholder="Title"
              className={`border p-2 w-full rounded ${
                errors.title ? "border-red-500" : "border-gray-300"
              } dark:bg-gray-700 dark:text-white`}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("description", {
                required: "Description is required",
                minLength: { value: 5, message: "Min 5 characters" },
              })}
              placeholder="Description"
              className={`border p-2 w-full rounded ${
                errors.description ? "border-red-500" : "border-gray-300"
              } dark:bg-gray-700 dark:text-white`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Add Task
          </button>
        </div>
      </form>

      {/* Drag & Drop Board */}
      <DndContext
        onDragEnd={(e) => {
          const id = Number(e.active.id);
          const status = e.over?.id as string;
          if (status) changeStatus(id, status);
        }}
      >
        <div className="grid grid-cols-3 gap-6">
          <Column id="TODO" title="TODO" list={todo} />
          <Column id="IN_PROGRESS" title="In Progress" list={progress} />
          <Column id="COMPLETED" title="Completed" list={done} />
        </div>
      </DndContext>
    </div>
  );
}

export default Dashboard;