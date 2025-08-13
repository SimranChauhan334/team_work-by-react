
// const CreateProject = () => {
//     return(
//         <h1>Create Project</h1>
//     )
// }

// export default CreateProject


import React, { useState } from "react"
import "../components/ProjectForm.css"

const ProjectForm = () =>{
    const [name , setName] = useState('')
    const [description, setDescription] = useState('')

    const handleSubmit = async(e) => {
        e.preventDefault()

        const token = localStorage.getItem("access_token");
        if(!token){
            alert('please login first')
            return
        }

        const response = await fetch("http://127.0.0.1:8000/api/projects/",{
            method : "POST",
            headers : {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                name,
                description,
            })
        })
        if(response.ok) {
            const data = await response.json();
            alert("Project created: " + data.name);

            setName("")
            setDescription("")
        } else {
            const error = await response.json()
            console.error("Error creating project:", error)
            alert("Failed to create project")
        }
    }

    return (
        <form className="project-form-container" onSubmit={handleSubmit}>
            <h1>create project</h1>
            <div>
                <label>Project Name:</label><br />
                <input
                   type="text"
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                   required
                ></input>
            </div>

            <div>
                <label>Description:</label><br />
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required

                ></input>
            </div>
            <br></br>
            <button type="Submit">Create Project</button>
        </form>
    )
}
export default ProjectForm
