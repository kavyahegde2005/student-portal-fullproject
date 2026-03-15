import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post("http://localhost:8000/api/login/", {
            username,
            password
        });

        console.log(response.data);
        alert("Login successful!");
        navigate("/");

    } catch (error) {
        console.error(error);
        const msg = error.response?.data ? JSON.stringify(error.response.data) : error.message;
        alert("Login failed: " + msg);
    }
}

    return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow" style={{width: "350px"}}>
            <h2 className="text-center mb-4">Login</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input 
                        type="text" 
                        className="form-control"
                        placeholder="Enter Username"
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                    />
                </div>

                <div className="mb-3">
                    <input 
                        type="password" 
                        className="form-control"
                        placeholder="Enter Password"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">Login</button>
            </form>
        </div>
    </div>
);
}

export default Login;
