import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const API_URL = "http://localhost:5000/api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const url =
        filter === "all"
          ? `${API_URL}/tasks`
          : `${API_URL}/tasks?status=${filter}`;
      const res = await axios.get(url);
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Task Manager
        </h1>

        {/* Task Form */}
        <TaskForm onTaskAdded={fetchTasks} />

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-6 mt-4">
          {["all", "pending", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                filter === f
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 mb-4 animate-pulse">
            Loading tasks...
          </p>
        )}

        {/* Task List */}
        <TaskList tasks={tasks} refreshTasks={fetchTasks} />
      </div>
    </div>
  );
}
