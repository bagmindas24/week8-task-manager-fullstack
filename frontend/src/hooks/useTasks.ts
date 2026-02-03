import { useState, useEffect } from "react";
import { apiService } from "../services/api";
import type { Task } from "../types/task";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ---------- LOAD TASKS ----------
  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await apiService.getTasks();
      setTasks(data);

    } catch (err: any) {
      setError(err?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  // ---------- CREATE TASK ----------
  const addTask = async (title: string, description: string) => {
    try {
      setError(null);

      const newTask = await apiService.createTask({
        title,
        description,
        priority: "HIGH",
        dueDate: new Date().toISOString(),
      });

      // instant UI update
      setTasks((prev) => [...prev, newTask]);

    } catch (err: any) {
      setError(err?.message || "Failed to create task");
    }
  };

  // ---------- UPDATE STATUS (Drag & Drop) ----------
  const changeStatus = async (id: number, status: string) => {
    try {
      setError(null);

      const updatedTask = await apiService.updateTaskStatus(id, status);

      // instant UI update with real backend response
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      );

    } catch (err: any) {
      setError(err?.message || "Failed to update status");
    }
  };

  // ---------- INITIAL LOAD ----------
  useEffect(() => {
    loadTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    addTask,
    changeStatus,
    reload: loadTasks,
  };
};