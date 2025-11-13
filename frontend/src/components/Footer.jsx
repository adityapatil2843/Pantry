// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-600 text-white py-4 text-center">
      <p className="text-sm">
        © {new Date().getFullYear()} Pantry. Built for college foodies 🍱
      </p>
    </footer>
  );
};

export default Footer;
