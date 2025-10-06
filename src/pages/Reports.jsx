import React, { useState, useEffect } from "react";
import ReportCard from "../component/ReportCard.jsx";
import reportsData from "../data/reports.json";
import { AnimatePresence } from "framer-motion";

const disasterTypes = ["All", "Flood", "Earthquake", "Wildfire", "Building Collapse"];

function Reports() {
  const [allReports] = useState(reportsData);
  const [filteredReports, setFilteredReports] = useState(reportsData);
  const [filterType, setFilterType] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  useEffect(() => {
    let result = [...allReports];
    
    if (filterType !== "All") {
      result = result.filter(report => report.type === filterType);
    }

    if (sortBy === "Newest") {
      result.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else {
      result.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }

    setFilteredReports(result);
  }, [filterType, sortBy, allReports]);

  return (
    <div className="min-h-screen w-[80%] m-auto bg-black text-white mt-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">Live Incident Feed</h1>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Browse, filter, and manage real-time disaster reports submitted by users on the ground.</p>
      </div>

      {/* Control Panel */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-white/5 p-4 rounded-2xl border border-white/10">
        <div className="flex items-center gap-2 mb-4 md:mb-0 overflow-x-auto pb-2">
            <span className="text-gray-400 font-semibold mr-2">Filter by:</span>
            {disasterTypes.map(type => (
                <button key={type} onClick={() => setFilterType(type)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${filterType === type ? "bg-cyan-500 text-white" : "bg-white/10 hover:bg-white/20"}`}>
                    {type}
                </button>
            ))}
        </div>
        <div>
            <select onChange={(e) => setSortBy(e.target.value)} value={sortBy} className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option value="Newest">Sort by Newest</option>
                <option value="Oldest">Sort by Oldest</option>
            </select>
        </div>
      </div>
      
      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <h3 className="text-2xl font-semibold text-gray-500">No reports found.</h3>
              <p className="text-gray-600">Try adjusting your filters.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Reports;