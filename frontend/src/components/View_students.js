import React, { useEffect, useState } from "react";

function ViewStudents() {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/students/")
            .then(res => res.json())
            .then(data => setStudents(data))
    }, []);

    return (
        <div className="container mt-4">
            <h2>Students List</h2>

            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Course</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.course}</td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default ViewStudents;