import React from 'react'

export default function Navbar(props) {
  return (
   <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <a className="navbar-brand mb-0 h1" href="/">{props.title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/student">Add Students</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/students">View Students</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Register/Login
          </a>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><a className="dropdown-item" href="/register">Register</a></li>
            <li><a className="dropdown-item" href="/login">Login</a></li>
          </ul>
        </li>
      </ul>
      <div className="form-check form-switch">
        <input className="form-check-input" type="checkbox" onClick={props.toggleMode} />
        <label className="form-check-label">
          Dark Mode
        </label>
      </div>
    </div>
  </div>
</nav>

  )
}
