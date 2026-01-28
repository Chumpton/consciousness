import React from 'react';
import './Navbar.css';

const Navbar = ({ activeTab, setActiveTab }) => {
    return (
        <nav className="navbar">
            <div className="rainbow-top-bar" />
            <div className="nav-left">
                <h1 className="brand-title mono">OBSERVER UI</h1>
            </div>

            <div className="nav-right">
                <button
                    className={`nav-btn mono ${activeTab === 'resources' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'resources' ? null : 'resources')}
                >
                    RESOURCES
                </button>
                <button
                    className={`nav-btn mono ${activeTab === 'exercises' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'exercises' ? null : 'exercises')}
                >
                    EXERCISES
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
