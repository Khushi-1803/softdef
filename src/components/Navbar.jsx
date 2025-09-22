import React, {  useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="flex justify-around items-center shadow py-2 w-full h-[45px]">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
            E
          </span>
          E-Comm
        </h2>
        <div className="hidden md:flex ">
          <ul className="flex justify-around items-center sm:gap-4 lg:gap-10 2xl:gap-24 ">
            <li className="text-blue-400">HOME</li>
            <li>BAG</li>
            <li>SNEAKERS</li>
            <li>BELT</li>
            <li>CONTACT</li>
          </ul>
        </div>

        <div className="flex items-center justify-end mr-3 gap-3">
          <img className="w-6 hidden sm:block" src={assets.cart} alt="cart" />
          <p className="hidden sm:block">Items</p>
          <p className="text-gray-400 hidden sm:block">$0.00</p>
        </div>
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-[60px] left-0 w-full z-50">
          <ul className="flex flex-col items-center gap-4 py-4">
            <li className="cursor-pointer text-blue-500 ">HOME</li>
            <li className="cursor-pointer hover:text-blue-500">BAG</li>
            <li className="cursor-pointer hover:text-blue-500">SNEAKERS</li>
            <li className="cursor-pointer hover:text-blue-500">BELT</li>
            <li className="cursor-pointer hover:text-blue-500">CONTACT</li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
