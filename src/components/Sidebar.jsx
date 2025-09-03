import React from 'react';
import './Sidebar.css';

function Sidebar() {
    const sections = Array.from({ length: 15 }, (_, i) => `Section ${i + 1}`);

    return (
        <aside className="sidebar">
            <ul>
                {sections.map(section => (
                    <li key={section}>{section}</li>
                ))}
            </ul>
        </aside>
    );
}

export default Sidebar;