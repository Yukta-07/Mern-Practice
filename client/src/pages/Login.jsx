import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';
import {toast} from "react-toastify"
const Login = () => {
  const [user ,setUser] = useState({
   email:"",
    password:""
  })
  const {storeTokenInLS} = useAuth();
  const navigate = useNavigate();
  const handleInput = (e) =>{
    let name = e.target.name;
    let value = e.target.value;
    setUser({
      ...user,
      [name]:value
    })
  }
const handleSubmit = async (e) => {
  e.preventDefault();

 try {
  const response = await fetch("http://localhost:5000/api/auth/login", 
{
  method:"POST",
  headers:{
    "Content-Type":"application/json",

  },
  body:JSON.stringify(user),
});

const res_data = await response.json();

  if(response.ok) {
  
    storeTokenInLS(res_data.token);
    setUser({email:"", password:""});
    navigate("/")
  }
else {
  toast(res_data.extraDetails ? res_data.extraDetails : res_data.message)
}
 } catch (error) {
  console.log(error)
 }

  }
  return (
    <>
    <section>
      <div className="section-login">
      <div className="container">
      <div className="row">
        <div className="col-lg-6">
          <img src="../image.png" alt="" width="500" height="500"/>
        </div>
        <div className="col lg-6">
        <h4>Login Form</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-2">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input
                        type="text"
                        name="email"
                        value={user.email}
                        onChange={handleInput}
                        className="form-control"
                        id="email"
                      />
                    </div>
                    <div className="mb-2">
                      <label htmlFor="password" className="form-label">Password</label>
                      <input
                        type="password"
                        name="password"
                        value={user.password}
                        onChange={handleInput}
                        className="form-control"
                        id="password"
                      />
                    </div>
                    <div>
                      <button type="submit" className="btn btn-primary">Login</button>
                    </div>
          </form>
        </div>
      </div>
    </div>
      </div>
    </section>
    
    </>
  )
}

export default Login