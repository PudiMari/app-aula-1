import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <Header />
            <div className="body-container">
                <MainContent />
                <Sidebar />
            </div>
        </div>
    );
}

export default App;