import React from "react";
import heroImage from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="bg-gray-100 pt-16 text-center">
      {/*Upper Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-black mb-4">
        We Build
        <br />
        <span className="text-purple-700">Productive</span> Apps
      </h1>

      {/* Subheading */}
      <p className="text-sm md:text-base lg:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto mb-5 p-3 text-center">
        At <span className="font-semibold text-indigo-700">TapNest</span> , we
        craft innovative apps designed to make everyday life simpler, smarter,
        and more exciting. Our goal is to turn your ideas into digital
        experiences that truly make an impact.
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
      <div className="bg-gradient-to-br from-purple-700 to-purple-500 text-white py-10 px-4 text-center ">
        {/*Lower Heading */}
        <h2 className="text-2xl md:text-4xl font-bold mb-10  text-white">
          Trusted By Millions, Built For You
        </h2>

        {/*Trusted Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Downloads part*/}
          <div className="p-6 text-white">
            <p className="text-sm mb-1">Total Downloads</p>
            <h3 className="text-4xl font-bold mb-2">29.6M</h3>
            <p className="text-xs text-white/80 mt-1">
              21% More Than Last Month
            </p>
          </div>

          {/* Reviews part*/}
          <div className="p-6 text-white">
            <p className="text-sm mb-1">Total Reviews</p>
            <h3 className="text-4xl font-bold mb-2">906K</h3>
            <p className="text-xs text-white/80 mt-1">
              48% More Than Last Month
            </p>
          </div>

          {/* Active Apps part */}
          <div className="p-6 text-white">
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
