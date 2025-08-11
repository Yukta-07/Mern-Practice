import React from 'react'
import { NavLink } from 'react-router-dom'
import "../component/Navbar.css"
import "../index.css"
import { useAuth } from '../store/auth'
const Navbar = () => {
  const {isLoggedIn} = useAuth();
  return (
    <>
      <header>
        <div className="container d-flex justify-content-between my-3">
          <div className="logo-brand">
            <NavLink to="/">Website</NavLink>
          </div>
          <div>
          <nav>
            <ul>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/services">Services</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
              {isLoggedIn ? (<li><NavLink to="/logout">Logout</NavLink></li>
            )  : ( <>
                <li><NavLink to="/register">Register</NavLink></li>
              <li><NavLink to="/login">Login</NavLink></li>
              </>
            )
}
            </ul>
          </nav>
        </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
