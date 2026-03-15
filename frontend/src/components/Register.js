import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const navigate = useNavigate();
    

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post("http://localhost:8000/api/register/", {
            username,
            password,
            email
        });

        console.log(response.data);
        alert("Registration successful!");
        navigate("/login");

    } catch (error) {
        console.error(error);
        const msg = error.response?.data ? JSON.stringify(error.response.data) : error.message;
        alert("Registration failed: " + msg);
    }
}

    return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow" style={{width: "350px"}}>
            <h2 className="text-center mb-4">Register</h2>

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
                        type="email" 
                        className="form-control"
                        placeholder="Enter Email"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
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
                <button type="submit" className="btn btn-primary w-100">Register</button>
            </form>
        </div>
    </div>
);
}

export default Register;
