import React from 'react';
import "./home.css";
const Home = () => {

  return (
    <>
    <section>
      <div className="container">
        <div className="row">
        <div className="col-lg-6">
<div className="banner-content">
  <small>We are World Best IT Company</small>
  <h1>Welcome</h1>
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
    <section className='container-fluid py-5'>
      <div className="container counter my-3">
        <div className='row
        '>
        <div className='col-md-3 check'>
          <span className='text-lg'>50+ </span>
          <p>Registered Companies</p>
        </div>
        <div className='col-md-3 check'>
          <span className='text-lg'>50+ </span>
          <p>Registered Companies</p>
        </div>
        <div className='check col-md-3'>
          <span className='text-lg'>50+ </span>
          <p>Registered Companies</p>
        </div>
        <div className='check col-md-3'>
          <span className='text-lg'>50+ </span>
          <p>Registered Companies</p>
        </div>
        
       </div>
       
      </div>
    </section>
   
    </>
  )
}

export default Home