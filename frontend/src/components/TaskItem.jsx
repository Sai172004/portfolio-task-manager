import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');

  const handleUpdate = () => {
    onUpdate(task._id, { title: editTitle, description: editDesc });
    setIsEditing(false);
  };

  const handleToggleComplete = () => {
    onUpdate(task._id, { completed: !task.completed });
  };

  if (isEditing) {
    return (
      <div className="card">
        <input 
          type="text" 
          className="form-control mb-2" 
          value={editTitle} 
          onChange={(e) => setEditTitle(e.target.value)} 
        />
        <textarea 
          className="form-control mb-2" 
          value={editDesc} 
          onChange={(e) => setEditDesc(e.target.value)} 
          rows="2"
        />
        <div className="task-actions">
          <button onClick={handleUpdate} className="btn" style={{ padding: '0.4rem 1rem' }}>Save</button>
          <button onClick={() => setIsEditing(false)} className="btn btn-danger" style={{ padding: '0.4rem 1rem', background: 'var(--text-muted)' }}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`card task-item ${task.completed ? 'completed' : ''}`}>
      <div>
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <small className="text-muted">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>
      <div className="task-actions">
        <button 
          onClick={handleToggleComplete} 
          className="btn" 
          style={{ padding: '0.4rem 1rem', background: task.completed ? 'var(--text-muted)' : 'var(--success)' }}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button 
          onClick={() => setIsEditing(true)} 
          className="btn" 
          style={{ padding: '0.4rem 1rem', background: 'var(--primary-color)' }}
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(task._id)} 
          className="btn btn-danger" 
          style={{ padding: '0.4rem 1rem' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
