import React from 'react';
import './Navbar.css'

function Navbar()
{
    return(
        <nav className = "navbar">
            <div className = "nav-left">
                <a href = "/" className = "logo">
                    RISE
                </a>
            </div>
            <div className = "nav-right">
                <ul className = "nav-links">
                    <li>
                        <a href = "/">Home</a>
                    </li>
                    <li>
                        <a href = "/Janiya">Janiya</a>
                    </li>
                    <li>
                        <a href = "/Khadija">Khadija</a>
                    </li>
                    <li>
                        <a href = "/Jayla">Jayla</a>
                    </li>
                    <li>
                        <a href = "/Wisdom">Wisdom</a>
                    </li>
                    <li>
                        <a href = "/Tyler">Tyler</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;