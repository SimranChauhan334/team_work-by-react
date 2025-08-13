
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../components/projectTask.css";

const ProjectTasks = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem("access_token");

      const res = await fetch(`http://127.0.0.1:8000/api/tasks/?project=${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setTasks(data.results || data);
      } else {
        console.error("Failed to fetch tasks");
      }
    };

    fetchTasks();
  }, [id]);

  return (
    <div className="tasks-container">
      <h1>Tasks</h1>
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks found.</p>
      ) : (
        <ul className="tasks-grid">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="task-card"
              onClick={() => navigate(`/tasks/${task.id}/`)}
            >
              <h4>{task.title}</h4>
              {task.description && <p>{task.description.substring(0, 50)}...</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectTasks;
