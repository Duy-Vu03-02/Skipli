import React, { useState } from "react";

const ManageMessages = () => {
    const [lessons, setLessons] = useState([
        { name: "Lesson 1", instructor: "Teacher A" },
        { name: "Lesson 2", instructor: "Teacher B" },
        { name: "Lesson 3", instructor: "Teacher C" },
        { name: "Lesson 4", instructor: "Teacher D" }
    ]);

    return (
        <section className="card">
            <h2>Manage Messages</h2>

            <div className="card-header">
                <h3>{lessons.length} Messages</h3>

                <div className="tools">
                    <button className="add-btn">
                        <i className="fa-solid fa-plus"></i>
                        Add Lesson
                    </button>

                    <div className="search-box">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder="Filter Lesson" />
                    </div>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Lesson Name</th>
                        <th>Instructor</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {lessons.map((lesson, index) => (
                        <tr key={index}>
                            <td>{lesson.name}</td>
                            <td>{lesson.instructor}</td>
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

export default ManageMessages;