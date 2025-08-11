import React from 'react';
import { NavLink } from 'react-router-dom';

const Error = () => {
  return (
    <section id="error-page">
      <div className="container">
        <h1 className="header text-white">404</h1>
        <h4>Sorry! Page not found</h4>
        <p>
          Oops! It seems the page you're trying to access doesn't exist.
        </p>
        <div className='btn btn-submit'>
          <NavLink to="/">Return Home</NavLink>
          <NavLink to="/contact">Report a Problem</NavLink>
        </div>
      </div>
    </section>
  );
};

export default Error;
