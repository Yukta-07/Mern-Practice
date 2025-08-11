import React from 'react'
import { NavLink , Outlet } from 'react-router-dom';
import { FaUser , FaHome} from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { TbMessageSearch } from "react-icons/tb";
import { useAuth } from '../../store/auth';
import { Navigate } from 'react-router-dom';
const AdminLayout = () => {
  const {user,isLoading} = useAuth();
  if(isLoading) {
    return <h1>Loading</h1>
  }
  if(!user.isAdmin) {
    return <Navigate to="/" />
  }
  return <>
  <header>
<div className="container">
    <nav>
        <ul>
            <li>
                <NavLink to="/admin/users"><FaUser /> users
                    </NavLink></li>
            <li><NavLink to="/admin/contacts"><IoMdContact /> contacts</NavLink></li>
            <li><NavLink to="/services"><TbMessageSearch /> Services</NavLink></li>
            <li><NavLink to="/"><FaHome /> Home</NavLink></li>
           
        </ul>
    </nav>
</div>
  </header>
  <Outlet></Outlet>
  </>
}

export default AdminLayout;