import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';
import {toast} from "react-toastify";
import { useParams } from 'react-router-dom';
const AdminUpdate = () => {
const {authorizationToken} = useAuth();
    const [data ,setData] = useState({
        username: "",
        email: "",
        phone: "",
        gender: "",
        role: "",
    });
    const params = useParams();
    const getSingleUserData = async(id) => {
        try {
          const response = await fetch(`http://localhost:5000/api/admin/users/${params.id}`,{
            method:"GET",
            headers:{
              Authorization:authorizationToken,
            },
          })
          
          const data = await response.json();
         
          console.log(`users single data${data}`)
         setData(data);
        } catch (error) {
            setError(error)
          console.log(error)
        }
          }
    useEffect(() =>{
getSingleUserData();
    },[])
    const [error, setError] = useState(null);
//     // const navigate = useNavigate();

    const handleInput = (e) => {
        const { name, value } = e.target;
        setData({
            ...data,
            [name]: value,
        });
    };

    const handleRoleSelect = (role) => {
        setData((prev) => ({
            ...prev,
            role,
        }));
    };

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/admin/users/update/${params.id}`,
                {
method:"PATCH",
headers:{
    "Content-Type":"application/json",
Authorization:authorizationToken,
},
body:JSON.stringify(data)
                } );

                if(response.ok) {
                    toast.success("updated successfully")
                }
                else {
                    toast.error("Not updated ")
                }
            
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <>
            <section>
                <main>
                    <div className="section-adminupdate">
                        <div className="container d-flex">
                            <div className="row">
                               
                                <div className="col-lg-12 col-12 registration-form">
                                    <h4>Update User data</h4>
                                    {error && <div className="alert alert-danger">{error}</div>}

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-2">
                                            <label htmlFor="username" className="form-label">Username</label>
                                            <input
                                                type="text"
                                                name="username"
                                                value={data.username}
                                                onChange={handleInput}
                                                className="form-control"
                                                id="username"
                                                autoComplete='off'
                                                required
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="email" className="form-label">Email address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={data.email}
                                                onChange={handleInput}
                                                className="form-control"
                                                id="email"
                                                autoComplete='off'
                                                required
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="phone" className="form-label">Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={data.phone}
                                                onChange={handleInput}
                                                className="form-control"
                                                id="phone"
                                                autoComplete='off'
                                                required
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="gender">Gender</label>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender"  checked={data.gender === 'male'}value="male" onChange={handleInput} id="gender-male" />
                                                <label className="form-check-label" htmlFor="gender-male">Male</label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender" value="female"  checked={data.gender === 'female'}onChange={handleInput} id="gender-female" />
                                                <label className="form-check-label" htmlFor="gender-female">Female</label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender" value="other" checked={data.gender === 'other'} onChange={handleInput} id="gender-other" />
                                                <label className="form-check-label" htmlFor="gender-other">Other</label>
                                            </div>
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="role">Role</label>
                                            <div className="dropdown">
                                                <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                                    {data.role || "Select Role"}
                                                </button>
                                                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                    <li onClick={() => handleRoleSelect("web-developer")}><a className="dropdown-item" href="#">Web Developer</a></li>
                                                    <li onClick={() => handleRoleSelect("java-developer")}><a className="dropdown-item" href="#">Java Developer</a></li>
                                                    <li onClick={() => handleRoleSelect("data-analyst")}><a className="dropdown-item" href="#">Data Analyst</a></li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div>
                                            <button type="submit" className="btn btn-primary">Update</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </section>
        </>
    );
// };
}
export default AdminUpdate;
