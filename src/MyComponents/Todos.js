import React from 'react';
import { TodoItem } from "./TodoItem";

export const Todos = (props) => {
  return (
    <div className="container my-5 pb-5">
      <h3 className="mb-4 text-gradient d-inline-block">Tasks Checklist</h3>
      {props.todos.length === 0 ? (
        <div className="glass-card text-center p-5 rounded-4 shadow-sm border border-light-subtle animate-pop-in">
          <p className="fs-5 text-light opacity-75 mb-0">🎉 Yay! No tasks to show. You're all caught up!</p>
        </div>
      ) : (
        <div className="row g-4">
          {props.todos.map((todo) => {
            return (
              <div className="col-12 col-md-6 col-lg-4 animate-pop-in" key={todo.sno}>
                <TodoItem todo={todo} onDelete={props.onDelete} onToggle={props.onToggle} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};