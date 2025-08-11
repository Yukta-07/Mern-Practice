import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';
import {toast} from "react-toastify";
const Register = () => {
    const { storeTokenInLS } = useAuth();
    const [user, setUser] = useState({
        username: "",
        email: "",
        phone: "",
        password: "",
        gender: "",
        role: "",
    });

    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleInput = (e) => {
        const { name, value } = e.target;
        setUser({
            ...user,
            [name]: value,
        });
    };

    const handleRoleSelect = (role) => {
        setUser((prev) => ({
            ...prev,
            role,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user),
            });
 const res_data = await response.json();
 console.log("res from server" , res_data);
            if (response.ok) {
                // const res_data = await response.json();
                storeTokenInLS(res_data.token);
                setUser({
                    username: "",
                    email: "",
                    phone: "",
                    password: "",
                    gender: "",
                    role: "",
                });
                navigate("/login");
            } else {
                // const errorData = await response.json();
                // setError(errorData.message || "Registration failed");
                toast(res_data.extraDetails ? res_data.extraDetails : res_data.message)
            }
        } catch (error) {
            console.error("Error:", error);
            setError("An error occurred. Please try again.");
        }
    };

    return (
        <>
            <section>
                <main>
                    <div className="section-register">
                        <div className="container d-flex">
                            <div className="row">
                                <div className="col-lg-6 col-12 reg-img">
                                    <img src="../image.png" alt="register-form" width="500" height="500" />
                                </div>
                                <div className="col-lg-6 col-12 registration-form">
                                    <h4>Registration Form</h4>
                                    {error && <div className="alert alert-danger">{error}</div>}

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-2">
                                            <label htmlFor="username" className="form-label">Username</label>
                                            <input
                                                type="text"
                                                name="username"
                                                value={user.username}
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
                                                value={user.email}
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
                                                value={user.phone}
                                                onChange={handleInput}
                                                className="form-control"
                                                id="phone"
                                                autoComplete='off'
                                                required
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
                                                autoComplete='off'
                                                required
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="gender">Gender</label>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender" value="male" onChange={handleInput} id="gender-male" />
                                                <label className="form-check-label" htmlFor="gender-male">Male</label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender" value="female" onChange={handleInput} id="gender-female" />
                                                <label className="form-check-label" htmlFor="gender-female">Female</label>
                                            </div>
                                            <div className="form-check">
                                                <input className="form-check-input" type="radio" name="gender" value="other" onChange={handleInput} id="gender-other" />
                                                <label className="form-check-label" htmlFor="gender-other">Other</label>
                                            </div>
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="role">Role</label>
                                            <div className="dropdown">
                                                <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                                    {user.role || "Select Role"}
                                                </button>
                                                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                                    <li onClick={() => handleRoleSelect("web-developer")}><a className="dropdown-item" href="#">Web Developer</a></li>
                                                    <li onClick={() => handleRoleSelect("java-developer")}><a className="dropdown-item" href="#">Java Developer</a></li>
                                                    <li onClick={() => handleRoleSelect("data-analyst")}><a className="dropdown-item" href="#">Data Analyst</a></li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div>
                                            <button type="submit" className="btn btn-primary">Register</button>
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
};

export default Register;
