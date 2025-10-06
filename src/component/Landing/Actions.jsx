import React from "react";
import { AlertTriangle, Info, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Actions() {
    const Navigate = useNavigate();

    const features = [
        {
            icon: <AlertTriangle size={40} className="text-red-400" />,
            title: "Report a Disaster",
            
            description:
                "Instantly report disasters with location and type. Your report helps emergency responders reach the affected area faster and save lives.",
        },
        {
            icon: <Info size={40} className="text-blue-400" />,
            title: "Get Real-time Information",
            navigate: '/map',
            description:
                "Access live updates, government alerts, and verified data about ongoing disasters in your region with interactive visualizations and feeds.",
        },
        {
            icon: <MapPin size={40} className="text-green-400" />,
            title: "Track Assistance & Shelters",
            description:
                "Find nearby rescue centers, relief camps, and medical facilities with map-based navigation powered by AI-driven coordination.",
        },
    ];

    return (
        <section className="py-20 bg-black text-white flex flex-col items-center">
            <h2 className="text-4xl font-bold mb-12 tracking-wide">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-[85%] mx-auto">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        onClick={() => Navigate(feature.navigate)}
                        className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
                    >
                        <div className="flex justify-center mb-4">{feature.icon}</div>
                        <h3 className="text-2xl font-semibold text-center mb-3">
                            {feature.title}
                        </h3>
                        <p className="text-gray-300 text-center leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Actions;
