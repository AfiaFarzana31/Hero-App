import React from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-5 flex flex-cols-2 md:flex-cols-1 justify-between items-center mb-6">
        {/* Logo section */}
        <a
          onClick={() => navigate("/")}
          className="flex items-center align-center gap-2 text-xl hover:text-purple-400 transition-colors"
        >
          <span>
            <img src={logo} alt="Hero Logo" className="h-6 w-auto" />
          </span>
          TapNest
        </a>

        {/* Social links section */}
        <div className="flex flex-col items-center">
          <p className="mb-2 font-semibold text-sm">Social Links</p>
          <div className="flex gap-4 text-xl">
            <a
              href="https://x.com/"
              className="hover:text-purple-400 transition-colors"
            >
              <i class="fa-brands fa-x-twitter"></i>
            </a>
            <a
              href="https://www.linkedin.com/"
              className="hover:text-purple-400 transition-colors"
            >
              <i class="fa-brands fa-linkedin-in"></i>
            </a>
            <a
              href="https://www.facebook.com/"
              className="hover:text-purple-400 transition-colors"
            >
              <i class="fa-brands fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright section */}
      <div className="text-center text-sm md:text-base py-2 border-t border-gray-200 mx-7">
        <p>Copyright © 2025 – All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
