import React from 'react'
import { useAuth } from '../store/auth';
const Service = () => {
  const {Services }= useAuth();
  return (
   <section>
    <div className="container">
 <h1 className="heading">Services</h1>
 <div className="row">

    {
      Services.map((curElement,index) => {
        const {price , services , duration} = curElement;
        return (
          <div className="col-lg-4 mb-4">
 <div className="card" key={index}>
          <img src="../webdev.png" className="card-img-top" alt="webdev"/>
          <div className="card-body">
            <p className="card-details ">
              <p>{price}</p>
              <h5>{services}</h5>    
              <p>{duration}</p> 
                 </p>
          </div>
        </div>
          </div>
         
        )
       
      })
    }

 </div>
    </div>
   </section>
  )
}

export default Service