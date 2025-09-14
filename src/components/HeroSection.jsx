import { MapPin } from "lucide-react";


export default function HeroSection() {
  const scrollToSection = () => {
    const explore = document.getElementById("gallery");
    if (explore) {
      explore.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <section
      className="h-screen bg-cover bg-center relative flex items-center justify-center text-white"
      style={{ backgroundImage: `url(/images/main.jpg)` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative text-center space-y-6">
        {/* Title */}
        <h1 className="text-6xl font-bold">XYZ Farmhouse</h1>

        {/* Location */}
        <a
          href="https://maps.google.com?q=XYZ+Farmhouse+Hyderabad+Telangana"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 underline hover:text-blue-300 transition"
        >
          <MapPin className="w-5 h-5" />
          <span>Hyderabad, Telangana</span>
        </a>
        <br></br>
        {/* Explore Button */}
        <button
          onClick={scrollToSection}
          className="inline-block bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition cursor-pointer"
        >
          Explore
        </button>
      </div>
    </section>
  );
  
}

  