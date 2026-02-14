import React, { useEffect, useState } from 'react';
import axios from 'axios';

function MyProjects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const managerData = localStorage.getItem('manager');
  let username = '';

  try {
    if (managerData) {
      const parsed = JSON.parse(managerData);
      username = parsed.username;
    }
  } catch (e) {
    setError('Invalid manager data in localStorage.');
  }

  useEffect(() => {
    const fetchProjects = async () => {
      if (!username) {
        setError('Manager username not found in localStorage.');
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:8080/manager/myprojects/${username}`);
        setProjects(res.data || []);
      } catch (err) {
        setError('❌ Failed to fetch projects. Please check your server or login status.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [username]);

  return (
    <div className="projects-container">
      <style>
        {`
          .projects-container {
            min-height: 100vh;
            padding: 24px;
            background-color: #edf2f7;
          }

          .projects-card {
            max-width: 1280px;
            margin: 0 auto;
          }

          .projects-title {
            font-size: 2rem;
            font-weight: 600;
            margin-bottom: 24px;
            text-align: center;
            color: #2b6cb0;
          }

          .error-message {
            background-color: #fbd5d5;
            color: #c53030;
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 24px;
            text-align: center;
          }

          .loading-text {
            text-align: center;
            color: #4a5568;
          }

          .no-projects-text {
            text-align: center;
            color: #718096;
          }

          .projects-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 24px;
          }

          @media (min-width: 768px) {
            .projects-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          .project-card {
            background-color: white;
            padding: 24px;
            border-radius: 16px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: box-shadow 0.3s ease;
          }

          .project-card:hover {
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
          }

          .project-title {
            font-size: 1.25rem;
            font-weight: 700;
            color: #2b6cb0;
            margin-bottom: 12px;
          }

          .project-description {
            font-size: 1rem;
            color: #4a5568;
            margin-bottom: 12px;
          }

          .project-dates {
            font-size: 0.875rem;
            color: #718096;
          }
        `}
      </style>

      <div className="projects-card">
        <h1 className="projects-title">My Projects</h1>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {loading ? (
          <p className="loading-text">Loading your projects...</p>
        ) : projects.length === 0 ? (
          <p className="no-projects-text">You haven't created any projects yet.</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <h2 className="project-title">
                  {project.projectName || 'Untitled Project'}
                </h2>
                <p className="project-description">
                  {project.projectDescription || project.description || 'No description provided.'}
                </p>
                <p className="project-dates">Start Date: {project.startDate || 'N/A'}</p>
                <p className="project-dates">End Date: {project.endDate || 'N/A'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyProjects;
