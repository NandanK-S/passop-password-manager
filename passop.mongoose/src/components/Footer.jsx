import React from "react";

const Footer = () => {
  return (
    <div className="bg-black text-white flex flex-col justify-center items-center w-full py-4">
      <div className="logo font-bold text-white text-2xl">
        <span className="text-green-500">&lt;</span>
        <span>Pass</span>
        <span className="text-green-500">OP/&gt;</span>
      </div>
      <div className="flex items-center">
        Created with <img className="w-6 mx-1.5" src="/icons/heart.png" alt="" /> by Nandan
      </div>
    </div>
  );
};

export default Footer;
