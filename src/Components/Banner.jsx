import React from "react";
import heroImage from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="bg-gray-100 pt-16 text-center">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-black mb-4">
        We Build
        <br />
        <span className="text-purple-700">Productive</span> Apps
      </h1>

      {/* Subheading */}
      <p className="text-sm md:text-base lg:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto mb-5 p-3 text-center">
        At HERIO.IO, we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting. Our goal is to turn your ideas into
        digital experiences that truly make an impact.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="btn border border-black text-black hover:scale-105 transition-transform"
        >
          <i class="fa-brands fa-google-play text-blue-700"></i>
          Google Play
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn border border-black text-black hover:scale-105 transition-transform"
        >
          <i class="fa-brands fa-app-store-ios text-blue-500"></i> App Store
        </a>
      </div>
      <div>
        <img
          src={heroImage}
          alt="Hero Banner"
          className="mx-auto mt-5 max-w-full h-auto"
        />
      </div>
      <div className="bg-gradient-to-br from-purple-200 to-pink-100 text-white py-16 px-4 text-center ">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold mb-10 text-gray-800">
          Trusted By Millions, Built For You
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Downloads */}
          <div className="rounded-xl p-6 shadow-md bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
            <p className="text-sm mb-1">Total Downloads</p>
            <h3 className="text-4xl font-bold mb-2">29.6M</h3>
            <p className="text-xs text-white/80 mt-1">
              21% More Than Last Month
            </p>
          </div>

          {/* Card 2: Reviews */}
          <div className="rounded-xl p-6 shadow-md bg-gradient-to-br from-pink-500 to-red-400 text-white">
            <p className="text-sm mb-1">Total Reviews</p>
            <h3 className="text-4xl font-bold mb-2">906K</h3>
            <p className="text-xs text-white/80 mt-1">
              48% More Than Last Month
            </p>
          </div>

          {/* Card 3: Active Apps */}
          <div className="rounded-xl p-6 shadow-md bg-gradient-to-br from-green-500 to-teal-400 text-white">
            <p className="text-sm mb-1">Active Apps</p>
            <h3 className="text-4xl font-bold mb-2">132+</h3>
            <p className="text-xs text-white/80 mt-1">31 More Will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
