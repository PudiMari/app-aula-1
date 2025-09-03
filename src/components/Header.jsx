import React from 'react';
import './Header.css';

function Header() {
    return (
        <header className="app-header">
            <div className="logo">LOGO</div>
            <nav>
                <span>Topic 1</span>
                <span>Topic 2</span>
                <span>Topic 3</span>
                <span>Topic 4</span>
            </nav>
            <div className="search-bar">
                <input type="text" placeholder="Search" />
            </div>
        </header>
    );
}

export default Header;