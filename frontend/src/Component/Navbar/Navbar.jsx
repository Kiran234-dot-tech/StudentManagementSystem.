import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container">
                
                <Link className="navbar-brand" to="/home">
                    Student Management
                </Link>

                <div className="navbar-nav">
                    <Link className="nav-link" to="/home">
                        Home
                    </Link>

                    <Link className="nav-link" to="/students">
                        Students
                    </Link>

                    <Link className="nav-link" to="/add-student">
                        Add Student
                    </Link>
                </div>
                
            </div>
        </nav>
    );
}

export default Navbar;