import {React, useEffect, useState } from 'react'
import { useAuth } from '../store/auth';
// import { toast } from 'react-toastify';
const AdminContacts = () => {
  const [contact , setContact] = useState([]);
  const {authorizationToken} = useAuth();
  const getAllContactsData = async() => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/contacts",
        {
          method:"GET",
          headers:{
            Authorization:authorizationToken,
          }
        }     
      );
      const data = await response.json();
      setContact(data);
      console.log("data of contacts",data);
      if(response.ok) {
        console.log(response);
      }
    } 
    catch (error) {
      console.log(error)
    }

  }
  const deleteContact = async(id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/contacts/delete/${id}`,{
        method:"DELETE",
        headers:{
          Authorization:authorizationToken,
        },
      })
      
      const data = await response.json();
      console.log(`contact admin data  after delete${data}`)
      if(response.ok) {
        getAllContactsData();
      }
    } catch (error) {
      console.log(error)
    }
      }
  useEffect(() => {
    getAllContactsData();
  },[])
  return (
   <section>
    <div className="container">
    <div className="admin-contacts">
      <table>
        <thead>
          <tr>

            <th>Username</th>
            <th>email</th>
            <th>message</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {contact.map((curContact , index) =>{
            return (
              <tr key={index}>
             
              <td>{curContact.username}</td>
              <td>{curContact.email}</td>
              <td>{curContact.message}</td>
              <td>
          <button onClick={() => deleteContact(curContact._id)} className='my-2'>Delete</button>
        </td>
            </tr>
            )
          })}
         
        </tbody>
      </table>
    </div>
    </div>
   </section>
  )
}

export default AdminContacts