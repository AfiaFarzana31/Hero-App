import React from "react";
import errorImage from "../assets/error-404.png";

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-50 px-4 text-center">
      {/* image part*/}
      <img src={errorImage} alt="404 Error" className="w-72 h-auto mb-6" />

      {/* Heading part */}
      <h1 className="text-3xl md:text-4xl font-bold text-purple-700 mb-2">
        Oops, page not found!
      </h1>

      {/* Subheading part*/}
      <p className="text-gray-600 text-sm md:text-base max-w-md mb-6">
        The page you are looking for is not available.
      </p>

      {/* Button part */}
      <button
        onClick={() => window.history.back()}
        className="btn bg-gradient-to-br from-purple-700 to-purple-400 text-white hover:bg-purple-700 font-semibold py-2 px-6 transition duration-300"
      >
        Go Back!
      </button>
    </div>
  );
};

export default Error;
