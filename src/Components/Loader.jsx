// src/components/Loader.jsx
import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white/70 flex items-center justify-center z-50">
      <div className="animate-spin rounded-full h-15 w-15 border-t-8 border-purple-600 border-solid"></div>
    </div>
  );
};

export default Loader;
