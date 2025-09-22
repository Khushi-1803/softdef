import React from "react";
import { assets } from "../assets/assets";

const Sbanner = () => {
  return (
    <>
      <div className="hidden  bg-gray-200 lg:flex items-center justify-around md:h-12 md:ml-6 hover:bg-gray-300">
        <div className="flex items-center  md:justify-between  gap-2.5 md:gap-8 md:ml-3">
          <p>13 items</p>
          <p>Sort By</p>
          <p>Name</p>
          <img className="w-8" src={assets.downarrow} />
          <p>Show</p>
          <p>12</p>
          <img className="w-8" src={assets.downarrow} />
        </div>
        <div className=" flex items-center ml-auto gap-4 md:mr-16">
          <img className="md:w-8 w-4" src={assets.menu1} />
          <img className="md:w-8 w-4" src={assets.menu2} />
        </div>
      </div>
      <div className="flex md:hidden items-center justify-around">
        <img
          className="w-12 h-12 px-2 py-2 border border-blue-400 rounded-full "
          src={assets.i1}
        />
        <img
          className="w-12 h-12 px-2 py-2 border border-blue-400 rounded-full "
          src={assets.i2}
        />
        <img
          className="w-12 h-12 px-2 py-2 border border-blue-400 rounded-full "
          src={assets.i3}
        />
        <img
          className="w-12 h-12 px-2 py-2 border border-blue-400 rounded-full "
          src={assets.i4}
        />
      </div>
    </>
  );
};

export default Sbanner;
