

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RegisterUser from "./pages//CreateUser"
import Login from "./pages/Login"
import CreateProject from "./pages/CreateProject";
// import Navbar from "./components/Navbar"
import Profile from "./pages/Profile";
import CreateTask from "./pages/CreateTask";
import ProjectTasks from "./pages/ProjectTasks";
import TaskDetail from "./pages/TaskDetails";


function App() {
  return (

    <Router>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Home />} />  
        <Route path="/createuser/" element={<RegisterUser/>} /> 
        <Route path="/login/" element={<Login/>}/>    
        <Route path="/create-project/" element={<CreateProject/>}/>
        <Route path="/Profile/" element={<Profile/>} />
        <Route path="/createtask/" element={<CreateTask/>} />
        <Route path="/projects/:id/tasks" element={<ProjectTasks />} />
        <Route path="/tasks/:task_id" element={<TaskDetail/>} />
        
      </Routes>
    </Router>
  );
}

export default App
