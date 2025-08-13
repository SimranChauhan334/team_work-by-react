

import React, { Component, useState } from "react"
import "../Components/TaskForm.css"

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [assignedTo, setAssignedTo] = useState("");
  const [project, setProject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [completed, setCompleted] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");

    const response = await fetch("http://127.0.0.1:8000/api/tasks/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description,
        status,
        assigned_to: assignedTo,
        project,
        due_date: dueDate,
        completed,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setMessage("✅ Task created successfully!");
      // Clear form
      setTitle("");
      setDescription("");
      setStatus("TODO");
      setAssignedTo("");
      setProject("");
      setDueDate("");
      setCompleted(false);
    } else {
      // setMessage(data.error || "❌ Failed to create task")
    }
  };

  return (
    <div className="task-form-container" style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Create Task</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        /><br />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select><br />

        <input
          type="number"
          placeholder="Assigned To (User ID)"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          required
        /><br />

        <input
          type="number"
          placeholder="Project ID (optional)"
          value={project}
          onChange={(e) => setProject(e.target.value)}
        /><br />

        <input
          type="datetime-local"
          placeholder="Due Date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        /><br />

        <label>
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Mark as completed
        </label><br /><br />

        <button type="submit">Create Task</button>
      </form>
    </div>
  );
};

export default CreateTask;
