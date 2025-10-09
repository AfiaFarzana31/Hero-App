import React from "react";
import notFoundImage from "../assets/App-Error.png";

const AppError = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4 text-center">
      {/*Image section*/}
      <img
        src={notFoundImage}
        alt="App Not Found"
        className="w-64 h-auto mb-6"
      />
      {/*Heading section*/}
      <h1 className="text-2xl md:text-3xl font-bold text-black-700 mb-2">
        OPPS!! APP NOT FOUND
      </h1>
      <p className="text-gray-600 text-sm md:text-base max-w-md mb-6">
        The App you are requesting is not found on our system. Please try
        another app.
      </p>
      {/*Button section*/}
      <button
        onClick={() => window.history.back()}
        className="btn bg-gradient-to-br from-purple-700 to-purple-400 text-white hover:bg-purple-700 font-semibold py-2 px-6 transition duration-300"
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppError;
