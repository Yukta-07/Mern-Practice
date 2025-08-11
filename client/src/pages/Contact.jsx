import React, { useState } from 'react'
import { useAuth } from '../store/auth';
const Contact = () => {
   const defaultContactForm = {
    username:"",
    email:"",
    message:"",
   };
  const [contact , setContact] = useState(defaultContactForm)
  const [userData , setUserData] = useState(true);
  
const {user} = useAuth();

if(userData && user) {
  setContact ({
    username:user.email,
    email:user.email,
    message:"",
  })
  setUserData(false);
}
  const handleInput = (e) =>{
    const name = e.target.name;
    const value = e.target.value;
    setContact({
      ...contact,
      [name]:value,
    })
  }
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/form/contact" ,{
        method:"POST",
        headers: {
          "Content-Type":"application/json",
        },
        body:JSON.stringify(contact)
      })
      if(response.ok) {
        setContact(defaultContactForm);
        const data = await response.json();
        console.log(data);
        alert('msg send')
      }
    } catch (error) {
      console.log(error);
    }


  }
  return (
   <>
   <section>
    <div className="container">
      <div className="row">
        <div className="col-lg-6">
          <img src="./image.png" alt="form" width="500px" height="500px" />
        </div>
        <div className="col-lg-6"> 
          <form onSubmit={handleSubmit}>
          <div className="mb-2">
                      <label htmlFor="username" className="form-label">Username</label>
                      <input
                        type="text"
                        name="username"
                        value={contact.username}
                        onChange={handleInput}
                        className="form-control"
                        id="username"
                        required
                        autoComplete='off'
                      />
                    </div>
          <div className="mb-2">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={contact.email}
                        onChange={handleInput}
                        className="form-control"
                        id="email"
                         required
                        autoComplete='off'
                      />
                    </div>
                    <label htmlFor="username" className="form-label">Message</label>
                    <div>
                    <textarea name="message" id="message"
 required
 autoComplete='off'
 cols="50"
 rows="10"
 value={contact.message}
 onChange={handleInput}></textarea>
                    </div>

<div>
  <button className='text-center'>Submit</button>
</div>
          </form>
        </div>
      </div>
    </div>
   </section>
   </>
  )
}

export default Contact