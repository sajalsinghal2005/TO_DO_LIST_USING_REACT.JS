import React, { useState } from 'react';

export const AddTodo = (props) => {
  const [title, settitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      alert("Title or description cannot be empty");
      return;
    }
    props.addTodo(title, desc);
    settitle("");
    setDesc("");
  };

  return (
    <div className="container my-4">
      <div className="glass-card p-4 rounded-4 shadow-lg border border-1 border-light-subtle animate-pop-in">
        <h3 className="mb-4 text-gradient d-inline-block">Add a New Task</h3>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label text-light opacity-75 fw-semibold">Todo Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => settitle(e.target.value)}
              className="form-control glass-input"
              id="title"
              placeholder="What needs to be done?"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="desc" className="form-label text-light opacity-75 fw-semibold">Todo Description</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="form-control glass-input"
              id="desc"
              rows="3"
              placeholder="Describe your task in details..."
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary glass-btn-submit px-4 py-2 mt-2 w-100 fw-bold">
            Add Todo
          </button>
        </form>
      </div>
    </div>
  );
};