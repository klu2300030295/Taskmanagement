import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ManagerLogin from './manager/ManagerLogin';
import ManagerRegister from './manager/ManagerRegister';
import DeveloperLogin from './developer/DeveloperLogin';
import DeveloperRegistration from './developer/DeveloperRegistration';
import ManagerDashboard from './manager/ManagerDashboard';
import CreateProject from './manager/CreateProject';
import MyProjects from './manager/MyProjects';
import ViewAllDevelopers from './manager/ViewAllDevelopers';
import ViewAllProjects from './developer/ViewAllProjects';
import LandingPage from './LandingPage';
import DeveloperDashboard from './developer/DeveloperDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/manager/login" element={<ManagerLogin />} />
      <Route path="/manager/dashboard" element={<ManagerDashboard />} />
      <Route path="/manager/register" element={<ManagerRegister />} />
      <Route path="/developer/login" element={<DeveloperLogin />} />
      <Route path="/developer/register" element={<DeveloperRegistration />} />
      <Route path="/manager/createproject" element={<CreateProject />} />
      <Route path="/manager/myprojects" element={<MyProjects />} />
      <Route path="/manager/project/:projectId/viewalldevelopers" element={<ViewAllDevelopers />} />
      <Route path="/developer/myprojects" element={<ViewAllProjects />} />
      <Route path="/developer/dashboard" element={<DeveloperDashboard />} />
    </Routes>
  );
}

export default App;
