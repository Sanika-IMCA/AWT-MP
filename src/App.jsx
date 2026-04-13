import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Desktop from './components/Desktop.jsx';
import MultiplayerCursors from './components/MultiplayerCursors.jsx';
import LockScreen from './components/LockScreen.jsx';

export default function App() {
    return (
        <Router>
            <div className="h-screen w-screen overflow-hidden bg-black relative">
                {/* Multiplayer cursors track across all screens! */}
                <MultiplayerCursors />
                
                {/* This handles our page routing */}
                <Routes>
                    <Route path="/" element={<LockScreen />} />
                    <Route path="/desktop" element={<Desktop />} />
                </Routes>
            </div>
        </Router>
    )
}
