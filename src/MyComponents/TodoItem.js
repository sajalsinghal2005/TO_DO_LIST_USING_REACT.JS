import React from 'react';

export const TodoItem = ({ todo, onDelete, onToggle }) => {
  return (
    <div className={`glass-card todo-card p-4 rounded-4 h-100 d-flex flex-column justify-content-between position-relative ${todo.completed ? 'todo-completed' : ''}`}>
      <div>
        <div className="d-flex align-items-start justify-content-between mb-3">
          <h4 className="todo-title text-light fw-bold mb-0 me-2">{todo.title}</h4>
          <div className="form-check-wrapper">
            <input
              type="checkbox"
              className="form-check-input glass-checkbox cursor-pointer"
              checked={!!todo.completed}
              onChange={() => onToggle(todo)}
              aria-label="Toggle Complete"
            />
          </div>
        </div>
        <p className="todo-desc text-light opacity-75">{todo.desc}</p>
      </div>
      <div className="d-flex align-items-center justify-content-between mt-3 pt-3 border-top border-light-subtle">
        <span className={`badge rounded-pill ${todo.completed ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
          {todo.completed ? '✓ Completed' : '⚡ Pending'}
        </span>
        <button
          className="btn btn-sm btn-danger glass-btn-delete px-3 rounded-3"
          onClick={() => onDelete(todo)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};
