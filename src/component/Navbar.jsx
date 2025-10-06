import React from 'react';
import { UserCircle2 } from 'lucide-react'; // simple icon for profile
import { useNavigate } from 'react-router-dom';

import logo from '../assets/preview.jpg'

function Navbar() {
    const Navigate = useNavigate();

    return (
        <div className="w-[80%] mx-auto border px-6 py-2 border-white rounded-3xl flex items-center justify-between  text-white bg-black/40 backdrop-blur-md shadow-lg">

            {/* Left - Logo */}
            <div className="flex items-center space-x-3">
                <img
                    src={logo}
                    alt="Logo"
                    className="h-12 w-12 rounded-full border-2 border-white shadow-md hover:scale-105 transition-transform duration-300"
                />
                <h1 className="text-2xl font-extrabold tracking-wide">DisasterNet</h1>
            </div>

            {/* Center - Tabs */}
            <div className="flex space-x-10 text-lg font-medium">
                <button onClick={() => Navigate('/')} className="hover:text-gray-300 transition-colors cursor-pointer">Home</button>
                <button onClick={() => Navigate('/reports')} className="hover:text-gray-300 transition-colors">Reports</button>
                <button onClick={() => Navigate('/analytics')} className="hover:text-gray-300 transition-colors">Analytics</button>
                <button onClick={() => Navigate('/resources')} className="hover:text-gray-300 transition-colors">Resources</button>
                <button onClick={() => Navigate('/map')} className="hover:text-gray-300 transition-colors">Map</button>
                <button onClick={() => Navigate('/about')} className="hover:text-gray-300 transition-colors">About</button>
            </div>

            {/* Right - Profile */}
            <div className="flex items-center space-x-3 cursor-pointer hover:text-gray-300 transition-colors">
                <UserCircle2 size={32} />
                <span className="font-medium">Profile</span>
            </div>
        </div>
    );
}

export default Navbar;
