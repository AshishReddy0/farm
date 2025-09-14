import { FaPhoneAlt, FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-black py-16 px-4">
      {/* Card Container */}
      <div className="bg-brand rounded-2xl shadow-lg p-8 max-w-6xl mx-auto text-white">
        {/* Title */}
        <h2 className="text-4xl font-bold mb-12 underline text-left hover:text-gray-300">
          CONTACT :
        </h2>

        {/* Contact Buttons */}
        <div className="flex justify-center gap-8 flex-wrap">
          {/* Phone */}
          <a href="tel:+911234567890" className="p-4 rounded-full bg-gray-800 hover:bg-gray-600">
            <FaPhoneAlt className="w-8 h-8 text-white" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/911234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-green-600 hover:bg-green-500"
          >
            <FaWhatsapp className="w-8 h-8 text-white" />
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-pink-600 hover:bg-pink-500"
          >
            <FaInstagram className="w-8 h-8 text-white" />
          </a>

          {/* Google Maps */}
          <a
            href="https://maps.google.com/?q=Your+Farmhouse+Location"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-red-600 hover:bg-red-500"
          >
            <FaMapMarkerAlt className="w-8 h-8 text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
