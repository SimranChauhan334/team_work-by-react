

import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import "../components/TasksDetails.css"


const TaskDetail = () => {

    const { task_id } = useParams()
    const [task, setTask] = useState(null)

    useEffect (() => {
        const fetchTask = async () => {
            const token = localStorage.getItem('access_token')

            const res = await fetch(`http://127.0.0.1:8000/api/tasks/${task_id}/`,{
                headers : {
                    "Content-Type" : "application/json",
                    Authorization : `Bearer ${token}`,
                }
            })

            if(res.ok){
                const data = await res.json()
                setTask(data)

            }else{
                console.error("Failed to fetch task");
            }
        }
        fetchTask()
    },[])

    if (!task) return <p>Loading task details...</p>

    return(

        <div style={{ maxWidth: "700px", margin: "auto", padding: "20px" }}>
            <h2>{task.title}</h2>
            <p className="task-des"><strong>Description:</strong> {task.description || "N/A"}</p>
            <p className="task-status"><strong>Status:</strong> {task.status}</p>
            <p className="assigned"><strong>Assigned To:</strong> {task.assigned_to?.username || "Unknown"}</p>
            <p className="name-proj"><strong>Project:</strong> {task.project?.name || task.project || "None"}</p>
            <p className="Date"><strong>Due Date:</strong> {task.due_date ? new Date(task.due_date).toLocaleString() : "Not set"}</p>
            <p className="created"><strong>Created At:</strong> {new Date(task.created_at).toLocaleString()}</p>
            {/* <p><strong>Updated At:</strong> {new Date(task.updated_at).toLocaleString()}</p> */}

            
            {/* <p><strong>Created At:</strong> {new Date(task.created_at).toLocaleString()}</p>
            <p><strong>Updated At:</strong> {new Date(task.updated_at).toLocaleString()}</p> */}
            <p className="task-complete"><strong>Completed:</strong> {task.completed ? "Yes" : "No"}</p>
        </div>
    )
}

export default TaskDetail