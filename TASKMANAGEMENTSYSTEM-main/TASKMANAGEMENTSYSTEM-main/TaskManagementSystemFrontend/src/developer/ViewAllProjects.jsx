import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewAllProjects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const username = localStorage.getItem('developer');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        if (!username) {
          setError('❌ Developer username not found in localStorage.');
          return;
        }

        const response = await axios.get(`http://localhost:8080/developer/projects/${username}`);
        setProjects(response.data);
      } catch (err) {
        setError('❌ Failed to fetch projects created by managers. Please check the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [username]);

  return (
    <div className="view-projects">
      <style>
        {`
          .view-projects {
            min-height: 100vh;
            padding: 24px;
            background-color: #f7fafc;
          }
          .title {
            font-size: 2rem;
            font-weight: 600;
            margin-bottom: 24px;
            text-align: center;
            color: #3182ce;
          }
          .error-message {
            background-color: #fed7d7;
            color: #e53e3e;
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 24px;
            text-align: center;
          }
          .loading-message {
            text-align: center;
            color: #a0aec0;
          }
          .no-projects {
            text-align: center;
            color: #a0aec0;
          }
          .project-card {
            background-color: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            transition: all 0.3s;
          }
          .project-card:hover {
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          }
          .project-title {
            font-size: 1.25rem;
            font-weight: 700;
            color: #2d3748;
          }
          .project-description {
            color: #4a5568;
            margin-bottom: 12px;
          }
          .project-date {
            font-size: 0.875rem;
            color: #718096;
          }
          .project-creator {
            font-size: 0.875rem;
            color: #718096;
            margin-top: 8px;
            font-style: italic;
          }
          .project-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 24px;
          }
        `}
      </style>
      <div className="max-w-5xl mx-auto">
        <h1 className="title">All Available Projects</h1>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p className="loading-message">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="no-projects">No projects found.</p>
        ) : (
          <div className="project-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h2 className="project-title">{project.projectName}</h2>
                <p className="project-description">
                  {project.projectDescription || project.description || 'No description'}
                </p>
                <p className="project-date">Start Date: {project.startDate || 'N/A'}</p>
                <p className="project-date">End Date: {project.endDate || 'N/A'}</p>
                <p className="project-creator">
                  Created by: {project.createdBy?.username || 'Unknown'}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAllProjects;
