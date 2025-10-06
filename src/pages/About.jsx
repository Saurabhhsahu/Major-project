import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../assets/About.jpg"; // ✅ Add an image to assets folder

function About() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-8 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            About DisasterNet
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            A revolutionary AI-powered disaster response platform designed to
            bring speed, coordination, and intelligence to crisis management.
          </p>
        </motion.div>

        {/* Content Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-14">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 flex justify-center"
          >
            <img
              src={aboutImg}
              alt="About"
              className="rounded-3xl border-4 border-white/20 shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Right Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="md:w-1/2 flex flex-col space-y-6"
          >
            <h2 className="text-3xl font-bold text-cyan-400">
              Our Mission: Saving Lives Through Intelligence
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              DisasterNet leverages Artificial Intelligence, real-time data, and
              advanced analytics to optimize how relief operations are managed.
              During emergencies, seconds matter — our platform ensures
              immediate data aggregation, rapid analysis, and faster decision-making
              to minimize casualties and maximize efficiency.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              From tracking floods, fires, and earthquakes to guiding civilians
              toward safe shelters, DisasterNet serves as a unified communication
              hub for responders, administrators, and affected citizens.
            </p>
          </motion.div>
        </div>

        {/* Core Features */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-24 grid md:grid-cols-3 gap-10"
        >
          <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md shadow-xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              Real-Time Reporting
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Citizens can report incidents instantly with location, images, and
              descriptions. IoT sensors and social media feeds provide automated
              data streams for accurate, real-time information.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md shadow-xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              AI-Powered Intelligence
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Our AI models assign urgency scores, detect duplicate reports,
              and verify information through natural language and image
              analysis — ensuring reliable, prioritized responses.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md shadow-xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              Crisis Coordination
            </h3>
            <p className="text-gray-300 leading-relaxed">
              DisasterNet integrates responders, administrators, and civilians
              into one platform — enabling efficient communication, live task
              management, and smart route planning.
            </p>
          </div>
        </motion.div>

        {/* Future Vision */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-24 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-6 text-blue-400">
            The Future of Disaster Management
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            In the future, DisasterNet aims to incorporate blockchain for
            transparent donation tracking, drone-based surveillance integration,
            and predictive analytics to forecast disaster-prone zones — creating
            a smarter, more resilient response system for all.
          </p>
          <button className="mt-8 px-8 py-3 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-600 transition-all duration-300">
            Join the Mission
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
