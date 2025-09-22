import React from "react";

const Bbanner = () => {
  return (
    <div className="hidden 2xl:flex bg-gray-100  flex-wrap items-center justify-center gap-15 h-12 shadow-sm text-sm mt-[-10px]">
      <a href="#" className="text-lg">
        1
      </a>
      <a href="#" className="text-lg">
        2
      </a>
      <a
        href="#"
        className="text-lg bg-blue-400 w-10 h-full text-white flex items-center justify-center "
      >
        3
      </a>
      <a href="#" className="text-lg">
        4
      </a>
      <a href="#" className="text-lg">
        5
      </a>
    </div>
  );
};

export default Bbanner;
