import React from 'react';
import PropTypes from 'prop-types';

export default function Header(props) {
  return (
    <nav className="navbar navbar-expand-lg glass-navbar sticky-top py-3 border-bottom border-light-subtle shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand text-gradient fw-extrabold fs-3" href="#/">
          ✨ {props.title}
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link nav-link-custom active" aria-current="page" href="#/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#/about">
                About
              </a>
            </li>
          </ul>

          <div className="d-flex search-wrapper" role="search">
            <input
              className="form-control glass-search-input"
              type="search"
              placeholder="🔍 Search tasks..."
              aria-label="Search"
              value={props.searchQuery}
              onChange={(e) => props.setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

Header.defaultProps = {
  title: "Your Title Here",
  searchQuery: ""
};

Header.propTypes = {
  title: PropTypes.string,
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func
};