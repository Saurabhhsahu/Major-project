import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import chatbot from "../assets/bot.png";

import Navbar from "../component/Navbar.jsx";
import Landing from "./Landing.jsx";
import Reports from "./Reports.jsx";
import Analytics from "./Analytics.jsx";
import Resources from "./Resources.jsx";
import About from "./About.jsx";
import MapPage from "./MapPage.jsx";

function Main() {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="relative bg-black w-full min-h-screen text-white items-center pt-6">
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Floating Chatbot Button */}
      {!showChat && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-3 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300"
            onClick={() => setShowChat(true)}
          >
            <img
              src={chatbot}
              alt="Chatbot"
              className="w-14 h-14 object-contain rounded-full"
            />
          </button>
        </div>
      )}

      {/* Chatbot Sidebar */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 90, damping: 15 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[380px] bg-white/10 backdrop-blur-lg border-l border-white/20 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/20">
              <h2 className="text-xl font-semibold">Disaster Assistant</h2>
              <button
                onClick={() => setShowChat(false)}
                className="hover:text-red-400 transition-colors"
              >
                <X size={28} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="self-start bg-white/20 p-3 rounded-2xl max-w-[80%]">
                👋 Hi! I’m your Disaster Response Assistant.  
                How can I help you today?
              </div>
              {/* You can map through chat messages here */}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/20 flex items-center space-x-3">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
              />
              <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full font-semibold transition-all">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Main;
