import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="w-screen bg-blue-200  text-gray-700 px-4 sm:px-10 py-10 lg:mt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-10 border-b border-gray-300">
        <div className="w-full">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
              E
            </span>
            E-Comm
          </h2>
          <p className="mt-3 text-sm">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>

        <div className="w-full">
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <p className="text-sm mb-3">
            Since the 1500s, when an unknown printer took a galley of type and
            scrambled it.
          </p>
          <div className="flex gap-4">
            <img className="w-5 h-5" src={assets.facebook} alt="Facebook" />
            <img className="w-5 h-5" src={assets.twitter} alt="Twitter" />
          </div>
        </div>

        <div className="w-full">
          <h3 className="font-semibold mb-2">Contact Us</h3>
          <p className="text-sm">
            E-Comm, 4578 Marmora Road,
            <br />
            Glasgow D04 89GR
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-10">
        <div>
          <h4 className="font-semibold mb-3">Information</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Information</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Service</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Information</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">My Account</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Information</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Our Offers</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Information</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms & Conditions</a>
            </li>
          </ul>
        </div>
      </div>

      <hr className="border-none h-px bg-gray-300 my-6" />

      <div className="flex flex-wrap justify-center md:justify-end gap-4">
        <img className="w-12 h-8 rounded-sm" src={assets.F2} alt="F2" />
        <img className="w-12 h-8 rounded-sm" src={assets.F1} alt="F1" />
        <img className="w-12 h-8 rounded-sm" src={assets.F4} alt="F4" />
        <img className="w-12 h-8 rounded-sm" src={assets.F3} alt="F3" />
      </div>
    </footer>
  );
};

export default Footer;
