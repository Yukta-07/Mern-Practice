import {React,  useEffect, useState } from 'react'
import { useAuth } from '../store/auth'
import { Link } from 'react-router-dom';

const AdminUsers = () => {
  const [ users,setUser] = useState([]);
  const {authorizationToken }= useAuth();
const  getAllUsersData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/users",{
        method:'GET',
        headers: {
          Authorization:authorizationToken,
        },
      });
      const data = await response.json();
      setUser(data);
      console.log(`users admin data ${data}`)
    } catch (error) {
      console.log(`error ${error}`)
    }
  }
 
  const deleteUser = async(id) => {
try {
  const response = await fetch(`http://localhost:5000/api/admin/users/delete/${id}`,{
    method:"DELETE",
    headers:{
      Authorization:authorizationToken,
    },
  })
  
  const data = await response.json();
  console.log(`users admin data  after delete${data}`)
  if(response.ok) {
    getAllUsersData();
  }
} catch (error) {
  console.log(error)
}
  }
    useEffect(() => {
      getAllUsersData();
    },[]);
    return (
    <>
    <section className="admin-users">
      <div className="container">
        <h2>Admin Users Data</h2>
     
      <div className="admin-users text-center"><table>
        <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Gender </th>
          <th>Role </th>
          <th>Update</th>
          <th> Delete</th>
        </tr>
        </thead>
        <tbody>
        {users.map((curUser , index) =>{
return (
  <tr key={index}>
    <td>
      {curUser.username}
    </td>
    <td>
      {curUser.email}
    </td>
    <td>
      {curUser.phone}
    </td>
    <td>
      {curUser.gender}
    </td>
    <td>
      {curUser.role}
    </td>
    <td>
     <Link to={`/admin/users/${curUser._id}/edit`}>Edit</Link> 
    </td>
    <td>
    <button onClick={() => deleteUser(curUser._id)}> Delete</button>
    </td>
  </tr>
)

    })}
        </tbody>
       
      </table>

      </div>
      </div>
    </section>

    </>
    )

}

export default AdminUsers;