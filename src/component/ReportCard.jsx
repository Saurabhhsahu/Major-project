import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, MapPinIcon, ShieldCheckIcon, ForwardIcon } from "@heroicons/react/24/solid";
import { FireIcon, BeakerIcon, BuildingOfficeIcon, LifebuoyIcon, SunIcon } from "@heroicons/react/24/outline";

const typeStyles = {
  Flood: { icon: LifebuoyIcon, color: "text-blue-400", bg: "bg-blue-500/10" },
  Earthquake: { icon: BeakerIcon, color: "text-amber-500", bg: "bg-amber-500/10" },
  Wildfire: { icon: FireIcon, color: "text-red-500", bg: "bg-red-500/10" },
  "Building Collapse": { icon: BuildingOfficeIcon, color: "text-gray-400", bg: "bg-gray-500/10" },
  default: { icon: SunIcon, color: "text-yellow-400", bg: "bg-yellow-500/10" },
};

const statusStyles = {
  Verified: "bg-green-500/20 text-green-400",
  Pending: "bg-yellow-500/20 text-yellow-400",
  Resolved: "bg-gray-500/20 text-gray-400",
};

function ReportCard({ report }) {
  const [currentImage, setCurrentImage] = useState(0);
  const { icon: TypeIcon, color, bg } = typeStyles[report.type] || typeStyles.default;

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % report.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + report.images.length) % report.images.length);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-lg overflow-hidden w-full mx-auto flex flex-col"
    >
      {/* Image Carousel */}
      <div className="relative h-60 w-full">
        <img
          key={currentImage}
          src={report.images[currentImage]}
          alt={`report-${report.id}-${currentImage}`}
          className="h-full w-full object-cover"
        />
        {report.images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-1 rounded-full text-white hover:bg-black/80 transition-colors">
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-1 rounded-full text-white hover:bg-black/80 transition-colors">
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Report Details */}
      <div className="p-5 space-y-3 flex-grow flex flex-col">
        <div className="flex justify-between items-start">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${bg}`}>
                <TypeIcon className={`h-5 w-5 ${color}`} />
                <span className={color}>{report.type}</span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusStyles[report.status]}`}>
                {report.status}
            </span>
        </div>

        <p className="text-gray-300 flex-grow">{report.description}</p>
        
        <div className="text-xs text-gray-400 border-t border-white/10 pt-3">
          <p className="font-semibold text-gray-200">{report.user}</p>
          <p className="flex items-center gap-1"><MapPinIcon className="h-3 w-3" /> {report.location}</p>
          <p>{new Date(report.timestamp).toLocaleString()}</p>
        </div>
      </div>
        
      {/* Action Buttons */}
      <div className="bg-black/20 p-3 flex justify-around border-t border-white/10">
          <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"><ShieldCheckIcon className="h-5 w-5 text-green-400"/> Verify</button>
          <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"><MapPinIcon className="h-5 w-5 text-blue-400"/> View Map</button>
          <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"><ForwardIcon className="h-5 w-5 text-red-400"/> Dispatch</button>
      </div>
    </motion.div>
  );
}

export default ReportCard;