import { assets } from "../assets/assets";
import React from "react";

const Sidebar = () => {
  const HotDeals = [
    "Nike",
    "Airmax",
    "Nike",
    "Adidas",
    "Vans",
    "All stars",
    "Adidas",
  ];
  const HotDealsItem = [2, 48, 14, 15, 23, 1, 95];
  const brand = ["Nike", "Nike", "Adidas", "All stars"];
  const brandItem = [99, 99, 99, 99];
  const colors = [
    "bg-blue-500",
    "bg-red-500",
    "bg-black",
    "bg-yellow-400",
    "bg-pink-500",
    "bg-gray-300",
  ];
  return (
    <div className="hidden lg:block w-90 px-2 py-5 ">
      <div className="bg-gray-200 grid grid-cols-2 overflow-hidden mb-8 py-10 ml-2 hover:bg-gray-300">
        <div className="px-3">
          <p className="font-bold mt-5 mb-5">Hot Deals</p>
          <ul className="space-y-7 mb-3 ml-2">
            {HotDeals.map((item, index) => (
              <p
                key={index}
                className={index === 2 ? "text-blue-500 font-semibold" : ""}
              >
                {item}
              </p>
            ))}
          </ul>
        </div>

        <div className="px-3">
          <ul className="space-y-7 text-right mr-3 mt-15">
            {HotDealsItem.map((item, index) => (
              <p
                key={index}
                className={index === 2 ? "text-blue-500 font-semibold" : ""}
              >
                {item}
              </p>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-gray-200 px-5 py-10 flex flex-col gap-4 overflow-hidden mb-8 hover:bg-gray-300">
        <p className="font-bold">PRICES</p>
        <div className="flex justify-between text-sm ">
          <span>Ranger:</span>
          <span>$13.99-$25.99</span>
        </div>
        <input
          type="range"
          min="0"
          max="1000"
          className="w-full accent-blue-500"
        />
      </div>

      <div className="bg-gray-200 overflow-hidden px-5 py-10 mb-8 hover:bg-gray-300">
        <p className="font-bold mb-5">Color</p>

        <div className="flex justify-around mr-3">
          {colors.map((colors, index) => (
            <div className="flex items-center gap-2">
              <span
                key={index}
                className={`w-5 h-5 rounded-full ${colors} transition-transform duration-300 transform hover:scale-125 hover:shadow-lg`}
              ></span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-200 grid grid-cols-2 overflow-hidden mb-8 lg:py-10 sm:py-8 hover:bg-gray-300">
        <div className="px-3">
          <p className="font-bold mt-8 mb-5  ml-2">BRAND</p>
          <ul className="lg:space-y-7 sm:space-y-2 mb-2 sm:mb-10 ml-2">
            {brand.map((item, index) => (
              <p
                key={index}
                className={index === 1 ? "text-blue-500 font-semibold" : ""}
              >
                {item}
              </p>
            ))}
          </ul>
        </div>

        <div className="px-3">
          <ul className="lg:space-y-7 sm:space-y-2 text-right mr-3 mt-15">
            {brandItem.map((item, index) => (
              <p
                key={index}
                className={index === 1 ? "text-blue-500 font-semibold" : ""}
              >
                {item}
              </p>
            ))}
          </ul>
        </div>
      </div>

      <div className="hidden 2xl:flex bg-gray-200 h-15 mt-12  items-center justify-center hover:bg-gray-300">
        MORE
      </div>
    </div>
  );
};

export default Sidebar;
