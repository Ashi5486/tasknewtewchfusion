import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required!");

    setLoading(true);
    try {
      await axios.post(`${API_URL}/tasks`, { title, description });
      setTitle("");
      setDescription("");
      onTaskAdded(); // Refresh task list
    } catch (err) {
      console.error("Failed to add task", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 bg-white p-4 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">Add New Task</h2>
      
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full mb-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        disabled={loading}
      />
      
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 w-full mb-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
        rows={3}
        disabled={loading}
      />
      
      <button
        type="submit"
        className={`w-full text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}
