import React from "react";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="w-full rounded-t-3xl bg-gray-700 text-white py-6 px-8 flex flex-col md:flex-row justify-between items-center"
    >
      {/* Left: Live Location */}
      <div className="flex flex-col items-start mb-4 md:mb-0">
        <span className="font-bold text-lg mb-1">Live Location</span>
        <span className="text-base">Kathmandu, Nepal</span>
        <iframe
          title="Kathmandu Location"
          src="https://maps.google.com/maps?q=Kathmandu&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="500"
          height="250"
          style={{ border: 0, marginTop: "8px", borderRadius: "8px" }}
          className="w-60 h-72 md:w-lg md:h-72 lg:w-lg lg:h-72"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
      {/* Right: Social and Contact */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          <FaInstagram className="text-pink-500 text-2xl" />
          <span className="font-semibold">@gyansanchi</span>
        </div>
        <span className="font-semibold">Contact Us: +977-1234567890</span>
        <span className="font-semibold">Gmail: gyansanchi@gmail.com</span>
      </div>
    </footer>
  );
};

export default Footer;
