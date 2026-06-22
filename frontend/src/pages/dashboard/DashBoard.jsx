import React, { useState } from "react";
import "./dashboard.css";

import ManageStudents from "../../components/ManageStudents";
import ManageLessons from "../../components/ManageLessons";
import ManageMessage from "../../components/ManageMessage";

const Dashboard = ({ user }) => {
    const [page, setPage] = useState("students");

    return (
        <div className="app">
            <aside className="sidebar">
                <nav>
                    <a
                        className={page === "students" ? "active" : ""}
                        onClick={() => setPage("students")}
                    >
                        <i className="fa-solid fa-user-graduate"></i>
                        Manage Students
                    </a>

                    <a
                        className={page === "lessons" ? "active" : ""}
                        onClick={() => setPage("lessons")}
                    >
                        <i className="fa-solid fa-book"></i>
                        Manage Lessons
                    </a>

                    <a
                        className={page === "messages" ? "active" : ""}
                        onClick={() => setPage("messages")}
                    >
                        <i className="fa-solid fa-book"></i>
                        Manage Messages
                    </a>
                </nav>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div></div>

                    <div className="actions">
                        <div className="avatar">
                            <i className="fa-solid fa-user"></i>
                            <span>{user?.phone}</span>
                        </div>
                    </div>
                </header>

                {page === "students" && <ManageStudents />}

                {page === "lessons" && <ManageLessons />}

                {page === "messages" && <ManageMessage />}
            </main>
        </div>
    );
};

export default Dashboard;