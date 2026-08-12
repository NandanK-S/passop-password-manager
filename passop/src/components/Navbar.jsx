import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex justify-between items-center px-4 md:px-40 py-5 h-14 ">
        <div className="logo font-bold text-white text-2xl">
          <a href="/">
            <span className="text-green-500">&lt;</span>
            <span>Pass</span>
            <span className="text-green-500">OP/&gt;</span>
          </a>
        </div>
        {/* <ul>
          <li className="flex gap-4">
            <a href="/">Home</a>
            <a href="/">About</a>
            <a href="">Contact</a>
          </li>
        </ul> */}

        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center rounded-full bg-green-700 cursor-pointer">
          <img className="invert w-9 p-1" src="/icons/github.svg" alt="github logo" />
          <span className="font-bold text-white px-2">GitHub</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
