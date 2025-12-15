import React from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function TaskList({ tasks, refreshTasks }) {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      refreshTasks();
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  const toggleStatus = async (task) => {
    try {
      await axios.put(`${API_URL}/tasks/${task._id}`, {
        status: task.status === "pending" ? "completed" : "pending",
      });
      refreshTasks();
    } catch (err) {
      console.error("Failed to update task", err);
    }
  };

  if (!tasks.length)
    return (
      <p className="text-center text-gray-500 mt-6 italic">No tasks found</p>
    );

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task._id}
          className="flex justify-between items-center border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white"
        >
          <div>
            <h3
              className={`font-semibold text-gray-800 text-lg ${
                task.status === "completed" ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-gray-600 text-sm mt-1">{task.description}</p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleStatus(task)}
              className={`px-3 py-1 rounded-md font-medium text-sm transition-colors duration-200 ${
                task.status === "pending"
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-yellow-500 hover:bg-yellow-600 text-white"
              }`}
            >
              {task.status === "pending" ? "Complete" : "Undo"}
            </button>
            <button
              onClick={() => handleDelete(task._id)}
              className="px-3 py-1 rounded-md bg-red-500 hover:bg-red-600 text-white font-medium text-sm transition-colors duration-200"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
