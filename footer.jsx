import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white py-10 px-16 mt-20 shadow-inner">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <p className="text-gray-700">&copy; 2025 Roastory. All rights reserved.</p>
        <div className="flex gap-6 text-gray-700">
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
