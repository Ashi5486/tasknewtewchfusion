import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function TaskList({ tasks, refreshTasks }) {
  const [editingTask, setEditingTask] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      refreshTasks();
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  const handleEdit = async (task) => {
    try {
      await axios.put(`${API_URL}/tasks/${task._id}`, {
        title: newTitle || task.title,
        description: newDescription || task.description,
      });
      setEditingTask(null);  // Hide the edit form
      refreshTasks();  // Refresh task list
    } catch (err) {
      console.error("Failed to update task", err);
    }
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setNewTitle("");
    setNewDescription("");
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
            {editingTask === task._id ? (
              <div>
                <input
                  type="text"
                  value={newTitle || task.title}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="border p-2 w-full mb-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                />
                <textarea
                  value={newDescription || task.description}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="border p-2 w-full mb-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
                  rows={3}
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(task)}
                    className="px-3 py-1 rounded-md bg-green-500 text-white font-medium"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 rounded-md bg-gray-500 text-white font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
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
            )}
          </div>
          <div className="flex gap-2">
            {editingTask !== task._id && (
              <button
                onClick={() => setEditingTask(task._id)}
                className="px-3 py-1 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm transition-colors duration-200"
              >
                Edit
              </button>
            )}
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
