import React from "react";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <>
      <div className="hidden md:flex bg-blue-400 p-6 my-5   md:mx-6 mx-auto rounded-lg overflow-hidden  ">
        <div className="flex-[0.6] flex flex-col justify-center items-start text-white md:mt-10 px-3 md:ml-10">
          <h2 className="md:text-3xl text-xl font-bold leading-snug">
            Adidas Men Running <br /> Sneakers
          </h2>
          <p className="mt-2 md:text-lg text-sm">
            Performance and design. Taken right to the edge
          </p>
          <button className="mt-4 text-white px-4 py-2 rounded-full font-semibold hover:bg-black/30 transition-all duration-300 hover:scale-105">
            Shop Now
          </button>
          <div className="hidden md:block h-1 w-16 ml-6 rounded-3xl bg-white mt-2"></div>
        </div>

        <div className="flex-[0.4] flex items-center justify-center">
          <img
            src={assets.Shoe}
            alt="Adidas Running Sneakers"
            className="h-full max-w-[350px] object-contain"
          />
        </div>
      </div>

      <div className="block md:hidden my-4">
        <div className='bg-[url("https://i.pinimg.com/736x/5a/4e/a5/5a4ea506f18bc48a393d7f3d7b4fdd01.jpg")] bg-cover bg-center h-64 w-80 mx-auto opacity-90 rounded-lg relative'>
          <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
          <div className="relative z-10 text-white px-5 py-10">
            <p className="font-extrabold text-3xl leading-snug">
              Super Flash Sale <br /> 50% off
            </p>
            <div className="flex items-center gap-4 mt-4">
              {["08", "32", "54"].map((time, idx) => (
                <p
                  key={idx}
                  className="bg-white text-black font-semibold h-10 w-10 flex items-center justify-center rounded-md text-sm"
                >
                  {time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
