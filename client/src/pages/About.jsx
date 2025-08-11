import React from 'react'
import { useAuth } from '../store/auth'
const About = () => {
  const {user} = useAuth();
  return (
  <section>
     <div className="container">
        <div className="row">
        <div className="col-lg-6">
<div className="banner-content">
  <h5>Welcome {user.username}</h5>
  <small>We are World Best IT Company</small>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
     Sit temporibus consectetur sequi tenetur, doloribus ipsa 
     beatae. Perferendis atque recusandae et.</p>
     <div className="d-flex gap-2">
<button className='connect'>Connect Now</button>
<button className='learn'>Learn More</button>
     </div>

</div>
</div>
<div className="col-lg-6">

</div>
        </div>
      
      </div>
  </section>
  )
}

export default About