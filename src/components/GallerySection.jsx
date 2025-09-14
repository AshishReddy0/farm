import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="gallery" className="bg-black py-16 px-4">
      {/* Card Container */}
      <div className="bg-brand rounded-2xl shadow-lg p-8 max-w-6xl mx-auto text-white">
        {/* Title aligned left */}
        <h2 className="text-4xl font-bold mb-8 underline cursor-pointer hover:text-gray-300">
          GALLERY :
        </h2>

        <div className="relative w-full">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Images Row */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-4 scroll-smooth no-scrollbar snap-x snap-mandatory"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <img
                key={i}
                src={`/images/img${i + 1}.jpg`}
                alt={`Farmhouse ${i + 1}`}
                className="w-[350px] h-[220px] flex-shrink-0 rounded-lg shadow-md object-cover snap-center"
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
