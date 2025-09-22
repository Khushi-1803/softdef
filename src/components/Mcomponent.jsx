import React from "react";
import { assets, products } from "../assets/assets";

const Mcomponent = () => {
  return (
    <div className="px-5 py-6 w-full mb-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
        {products.slice(0, 8).map((item, index) => {
          const starRating = 4;
          const stars = Array(starRating).fill(null);

          return (
            <div
              key={index}
              className={`relative border border-gray-200 overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform duration-500 rounded-lg bg-white shadow-sm ${
                index >= 4 ? "hidden xl:block" : ""
              }`}
            >
              <span className="absolute top-0 left-0 bg-red-500 px-2 py-1 rounded-md text-white font-semibold text-xs sm:text-sm">
                HOT
              </span>

              <img
                className="w-full h-44 sm:h-52 md:h-56 lg:h-64 object-cover bg-gray-200"
                src={item.image}
                alt={item.name}
              />

              <p className="text-center mt-3 font-bold text-base sm:text-lg md:text-xl px-2 truncate">
                {item.name}
              </p>

              <div className="flex items-center justify-center gap-1 mt-2">
                {stars.map((_, idx) => (
                  <img
                    key={idx}
                    src={assets.stary}
                    className="w-4 sm:w-5 h-4 sm:h-5"
                    alt="star"
                  />
                ))}
                <img
                  src={assets.starg}
                  className="w-4 sm:w-5 h-4 sm:h-5"
                  alt="star gray"
                />
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3 mt-3 mb-4">
                <p className="text-blue-500 font-bold text-base sm:text-lg md:text-xl">
                  {item.price}
                </p>
                <p className="text-gray-400 line-through text-xs sm:text-sm md:text-base">
                  {item.offerPrice}
                </p>
                <p className="text-red-500 font-semibold text-xs sm:text-sm md:text-base">
                  {item.offer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Mcomponent;
