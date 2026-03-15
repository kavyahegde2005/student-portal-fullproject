import React, { useState } from 'react';
import axios from 'axios';

function AddStudent() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post("http://localhost:8000/api/student/", {
            name: name,
            age: age,
            course: course
        });
        console.log(response.data);
        alert("Student added successfully!");


    } catch (error) {
        console.error("Error adding student:", error);
        alert("Failed to add student: " + error.message);
    }
}   
return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow" style={{width: "350px"}}>
            <h2 className="text-center mb-4">Add Student</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input
                        type="number"
                        className="form-control"
                        id="age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="course">Course</label>
                    <input
                        type="text"
                        className="form-control"
                        id="course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Add Student
                </button>
            </form>
        </div>
    </div>
); 
}
export default AddStudent;