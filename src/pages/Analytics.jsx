import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, Radar, RadarChart, PolarGrid, PolarAngleAxis,
} from "recharts";
import { motion } from "framer-motion";
import { allIncidents, resourceData } from "../data/analyticsData.js";
import { ClockIcon, BellAlertIcon, ShieldCheckIcon } from "@heroicons/react/24/solid";

const URGENCY_COLORS = { Critical: "#FF4C4C", High: "#FFA64C", Medium: "#4C9AFF", Low: "#4CFF7F" };

const StatCard = ({ icon, title, value, unit }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="bg-white/10 backdrop-blur-md p-6 rounded-3xl flex items-center space-x-4 border border-white/20"
  >
    <div className="bg-dark-accent/20 p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-2xl font-bold">
        {value} <span className="text-lg font-medium text-gray-300">{unit}</span>
      </p>
    </div>
  </motion.div>
);

function Analytics() {
  const [timeFilter, setTimeFilter] = useState("all");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    let data = allIncidents;
    if (timeFilter !== "all") {
      const days = parseInt(timeFilter);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      data = allIncidents.filter(item => new Date(item.date) >= cutoffDate);
    }
    setFilteredData(data);
  }, [timeFilter]);

  const getDisasterCount = () => {
    const counts = filteredData.reduce((acc, curr) => {
      acc[curr.type] = (acc[curr.type] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([type, count]) => ({ type, count }));
  };

  const getUrgencyDistribution = () => {
    const counts = filteredData.reduce((acc, curr) => {
      acc[curr.urgency] = (acc[curr.urgency] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const totalIncidents = filteredData.length;
  const avgResponseTime = totalIncidents > 0 
    ? (filteredData.reduce((acc, curr) => acc + curr.responseTime, 0) / totalIncidents).toFixed(0)
    : 0;

  return (
    <div className="min-h-screen w-[80%] m-auto bg-dark-bg text-white p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-dark-accent">Analytics Dashboard</h1>
        <p className="text-gray-400">Real-time insights into disaster response operations.</p>
      </header>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon={<BellAlertIcon className="h-6 w-6 text-dark-accent"/>} title="Total Incidents" value={totalIncidents} />
        <StatCard icon={<ClockIcon className="h-6 w-6 text-dark-accent"/>} title="Avg. Response Time" value={avgResponseTime} unit="min" />
        <StatCard icon={<ShieldCheckIcon className="h-6 w-6 text-dark-accent"/>} title="Active Rescue Teams" value="85" />
      </div>

      {/* Filters */}
      <div className="flex space-x-2 mb-8 bg-white/5 p-2 rounded-full w-fit">
        {["7d", "30d", "all"].map((filter) => (
          <button
            key={filter}
            onClick={() => setTimeFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              timeFilter === filter ? "bg-dark-accent text-white" : "text-gray-400 hover:bg-white/10"
            }`}
          >
            {filter === '7d' ? '7 Days' : filter === '30d' ? '30 Days' : 'All Time'}
          </button>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Disaster Count by Type */}
        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.2}} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4">Incidents by Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={getDisasterCount()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff33" />
              <XAxis dataKey="type" stroke="#ffffffaa" />
              <YAxis stroke="#ffffffaa" />
              <Tooltip cursor={{fill: '#ffffff1a'}} contentStyle={{ backgroundColor: "#111", border: "1px solid #ffffff33", borderRadius: '10px' }} />
              <Bar dataKey="count" fill="#4C9AFF" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Incident Urgency */}
        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.4}} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4">Incident Urgency</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={getUrgencyDistribution()} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} label>
                {getUrgencyDistribution().map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={URGENCY_COLORS[entry.name]} />
                ))}
              </Pie>
              <Legend iconType="circle" />
              <Tooltip contentStyle={{ backgroundColor: "#111", border: "1px solid #ffffff33", borderRadius: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
        
        {/* Resource Allocation */}
        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.6}} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-xl lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Resource Allocation (%)</h2>
            <ResponsiveContainer width="100%" height={300}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={resourceData}>
                    <PolarGrid stroke="#ffffff33" />
                    <PolarAngleAxis dataKey="resource" stroke="#ffffffaa" />
                    <Radar name="Deployed" dataKey="deployed" stroke="#FF4C4C" fill="#FF4C4C" fillOpacity={0.6} />
                    <Tooltip contentStyle={{ backgroundColor: "#111", border: "1px solid #ffffff33", borderRadius: '10px' }} />
                    <Legend />
                </RadarChart>
            </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}

export default Analytics;