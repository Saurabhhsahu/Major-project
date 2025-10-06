import React from "react";
import { motion } from "framer-motion";
import heroImg from "../../assets/Hero.jpg"; // ✅ Add your hero image here

function Hero() {
  return (
    <section className="h-[90vh] w-full flex items-center justify-center bg-gradient-to-b from-black to-gray-900 text-white px-12 py-10">
      <div className="w-[80%] flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left: About Section */}
        <motion.div
          className="md:w-1/2 flex flex-col space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-extrabold leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              AI-Driven Disaster Response
            </span>
            <br /> & Relief Management
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed">
            A next-generation platform that leverages Artificial Intelligence, 
            real-time data, and IoT integration to revolutionize disaster 
            management — ensuring faster responses, smarter coordination, 
            and life-saving decisions when they matter most.
          </p>

          <div className="flex space-x-6 mt-4">
            <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-xl shadow-lg transition-all duration-300">
              Get Started
            </button>
            <button className="px-6 py-3 border-2 border-white rounded-xl hover:bg-white hover:text-black transition-all duration-300">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right: Image Section */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="relative">
            <img
              src={heroImg}
              alt="Disaster Management"
              className="rounded-3xl shadow-2xl border-4 border-white/30 hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
