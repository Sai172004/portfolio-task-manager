import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const res = await api.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        setError('Failed to fetch tasks');
        if (err.response?.status === 401) {
            // Token might be expired, handled by app level ideally, but logging out here
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async (taskData) => {
    setLoading(true);
    try {
      const res = await api.post('/tasks', taskData);
      setTasks([...tasks, res.data]);
    } catch (err) {
      setError('Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  // Update Task
  const updateTask = async (id, updatedData) => {
    try {
      const res = await api.put(`/tasks/${id}`, updatedData);
      setTasks(tasks.map(task => task._id === id ? res.data : task));
    } catch (err) {
      setError('Failed to update task');
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <p>Manage your tasks here.</p>
      </div>

      {error && (
        <div style={{ background: 'var(--danger)', color: 'white', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <TaskForm onSubmit={addTask} loading={loading} />

      <h2 style={{ marginTop: '2rem' }}>Your Tasks</h2>
      
      {loading && tasks.length === 0 ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks found. Add some above!</p>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <TaskItem 
              key={task._id} 
              task={task} 
              onUpdate={updateTask} 
              onDelete={deleteTask} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
