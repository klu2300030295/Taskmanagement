import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateProject() {
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
    startDate: '',
    endDate: '',
    username: '', 
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedManager = localStorage.getItem('manager');
    if (storedManager) {
      try {
        const parsedManager = JSON.parse(storedManager);
        if (parsedManager.username) {
          setFormData(prev => ({ ...prev, username: parsedManager.username }));
        } else {
          console.error("Manager object does not contain username.");
        }
      } catch (err) {
        console.error("Invalid manager data in localStorage");
      }
    } else {
      console.log("no-manager");
    }
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (new Date(formData.startDate) >= new Date(formData.endDate)) {
      setMessage('❌ End date must be after start date.');
      return;
    }

    const payload = {
      projectName: formData.projectName,
      projectDescription: formData.description,
      startDate: formData.startDate,
      endDate: formData.endDate,
      createdBy: {
        username: formData.username,
      },
    };

    console.log("Sending payload:", payload); // for debugging

    try {
      const response = await axios.post('http://localhost:8080/manager/createproject', payload);
      setMessage(`✅ ${response.data}`);
      setTimeout(() => navigate('/manager/dashboard'), 2000);
    } catch (err) {
      console.error(err);
      setMessage(`❌ ${err.response?.data || 'Server error. Try again.'}`);
    }
  };

  return (
    <div className="create-project-container">
      <style>
        {`
          .create-project-container {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #f7fafc;
          }
          .form-container {
            background-color: white;
            padding: 32px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 600px;
          }
          .form-title {
            font-size: 1.875rem;
            font-weight: 700;
            margin-bottom: 16px;
            text-align: center;
            color: #2b6cb0;
          }
          .message {
            text-align: center;
            margin-bottom: 16px;
          }
          .message.success {
            color: #38a169;
          }
          .message.error {
            color: #e53e3e;
          }
          .input-field {
            width: 100%;
            padding: 12px;
            margin-bottom: 16px;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            font-size: 1rem;
          }
          .input-field:focus {
            border-color: #63b3ed;
            outline: none;
          }
          .input-group {
            display: flex;
            gap: 16px;
            margin-bottom: 16px;
          }
          .input-group input {
            flex: 1;
          }
          .submit-button {
            width: 100%;
            padding: 12px;
            background-color: #3182ce;
            color: white;
            font-size: 1.125rem;
            border-radius: 8px;
            cursor: pointer;
            transition: background-color 0.3s;
          }
          .submit-button:hover {
            background-color: #2b6cb0;
          }
        `}
      </style>

      <div className="form-container">
        <h2 className="form-title">Create New Project</h2>
        
        {message && (
          <div className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="projectName"
            placeholder="Project Name"
            value={formData.projectName}
            onChange={handleChange}
            required
            className="input-field"
          />
          <textarea
            name="description"
            placeholder="Project Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="input-field"
          />
          <div className="input-group">
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>

          {/* Show username (read-only for transparency) */}
          <input
            type="text"
            name="username"
            value={formData.username}
            readOnly
            className="input-field"
          />

          <button type="submit" className="submit-button">
            Create Project
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProject;
