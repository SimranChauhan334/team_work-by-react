

// import { useNavigate } from "react-router-dom"
// import React, { useEffect, useState } from "react"
// import "../components/home.css";
// import Sidebar from "../components/Sidebar"
// // import Sidebar from "../components/Sidebar";

// import ProjectCard from "../components/ProjectCard";

// const Home = () => {
//   const navigate = useNavigate()
//   const [projects, setProjects] = useState([])
  
//   const handleLoginClick = () => {
//     navigate("/login")

//   }

//   useEffect(() =>{
//     const fetchProducts = async () => {
//       const token = localStorage.getItem("access_token")
      
//       const response = await fetch ("http://127.0.0.1:8000/api/projects/",{
//         headers : {
//           "Content-Type" : "application/json",
//           Authorization: `Bearer ${token}`,
//         }
//       })
//       if(response.ok){
//         const data = await response.json()
//         setProjects(data.results)

//       } else {
//         console.error("failed to fetch projects")
//       }
//     }

//     fetchProducts()

//   },[])

//   return (

//     <div className="dashboard">
//       <Sidebar />
      
//       <div className="main-content">
//         <div className="header">
//           <h2>All Projects</h2>
//           <button className="create-btn" onClick={() => navigate("/create-project")}>+ Create</button>
//         </div>

//         {projects.length === 0 ? (
//           <p>No projects found.</p>
//         ) : (
//           <div className="project-grid">
//             {projects.map((project) => (
//               <ProjectCard
//                 key={project.id}
//                 project={project}
//                 onClick={() => navigate(`/projects/${project.id}/tasks`)}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>

  //   <div className="home-container">
  //     {/* <h1>Hello</h1> */}

  //     <h2>all projects</h2>

  //     {projects.length == 0 ? (
  //       <p>No projects found.</p>

  //     ) : (
  //       <ul className="project-list">
  //         {projects.map ((project) => (
  //           <li key={project.id} 
  //             className="project-item"
  //             onClick={() => navigate(`/projects/${project.id}/tasks`)}
  //             >
  //             <h3 className="project-title">{project.name}</h3>
  //             <p className="project-description">{project.description}</p>
  //             <small className="project-meta">
  //               Created_by : {project.created_by?.username}
  //               Created at: {new Date(project.created_at).toLocaleString()}
                
  //             </small>
  //           </li>
  //         ))}
  //       </ul>
  //     )}
  //   </div>
  // )
// }
// export default Home



import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "../components/home.css";
import Sidebar from "../components/Sidebar";

const Home = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const token = localStorage.getItem("access_token");

      const response = await fetch("http://127.0.0.1:8000/api/projects/", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProjects(data.results);
      } else {
        console.error("Failed to fetch projects");
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content" style={{ marginLeft: '220px' }}>
        <div className="header">
          <h2>All Projects</h2>
          <button className="create-btn" onClick={() => navigate("/create-project")}>+ Create</button>
        </div>

        {projects.length === 0 ? (
          <p>No projects found.</p>
        ) : (
          <ul className="simple-project-list">
            {projects.map((project) => (
              <li
                key={project.id}
                className="simple-project-item"
                onClick={() => navigate(`/projects/${project.id}/tasks`)}
              >
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="meta">
                  <span>Created by: {project.created_by?.username || "Unknown"}</span><br />
                  <span>Created at: {project.created_at ? new Date(project.created_at).toLocaleString() : "N/A"}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Home;
