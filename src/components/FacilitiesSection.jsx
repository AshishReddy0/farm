import {
    Car,
    Trees,
    Droplet,
    Home,
    Projector,
    Wifi,
    Flame,
  } from "lucide-react";
  
  export default function FacilitiesSection() {
    const facilities = [
      { icon: Car, name: "Parking" },
      { icon: Trees, name: "Lawn" },
      { icon: Droplet, name: "Pool" },
      { icon: Home, name: "3 Bedrooms" },
      { icon: Projector, name: "Projector" },
      { icon: Wifi, name: "Wi-Fi" },
      { icon: Flame, name: "Grill" },
    ];
  
    return (
      <section id="facilities" className="bg-black py-16 px-4">
        {/* Card Container */}
        <div className="bg-brand rounded-2xl shadow-lg p-8 max-w-6xl mx-auto text-white">
          {/* Title */}
          <h2 className="text-4xl font-bold mb-12 underline cursor-pointer hover:text-gray-300 text-left">
            FACILITIES :
          </h2>
  
          {/* Grid of Facilities */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {facilities.map(({ icon: Icon, name }, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <Icon className="w-6 h-6 text-white" />
                <span className="text-lg font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  