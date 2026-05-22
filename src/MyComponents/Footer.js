import React from 'react';

export const Footer = () => {
  return (
    <footer className="glass-footer text-light py-4 mt-auto border-top border-light-subtle">
      <div className="container text-center">
        <p className="mb-0 opacity-75 fw-medium">
          Copyright &copy; {new Date().getFullYear()} MyTodoList.com. Built with ❤️ and style.
        </p>
      </div>
    </footer>
  );
};
