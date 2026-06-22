import React, { useState } from "react";

const ManageStudents = () => {
    const [students, setStudents] = useState([
        { name: "Student 1", email: "123@gmail.com" },
        { name: "Student 2", email: "123@gmail.com" },
        { name: "Student 3", email: "123@gmail.com" },
        { name: "Student 4", email: "123@gmail.com" }
    ]);

    return (
        <section className="card">
            <h2>Manage Students</h2>

            <div className="card-header">
                <h3>{students.length} Students</h3>

                <div className="tools">
                    <button className="add-btn">
                        <i className="fa-solid fa-plus"></i>
                        Add Student
                    </button>

                    <div className="search-box">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder="Filter Student" />
                    </div>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student, index) => (
                        <tr key={index}>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>
                                <span className="status">Active</span>
                            </td>
                            <td>
                                <button className="edit">Edit</button>
                                <button className="delete">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default ManageStudents;