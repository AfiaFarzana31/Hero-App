import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white/70 flex items-center justify-center z-50">
      <span className="loading loading-spinner loading-lg text-purple-600"></span>
    </div>
  );
};

export default Loader;
