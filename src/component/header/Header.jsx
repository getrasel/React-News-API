import React, { useState } from "react";
import { Logo } from "./Logo";
import { Navmenu } from "./Navmenu";
import Topright from "./topright";
import Sidebar from "../sidebar/Sidebar";

const Header = () => {
  const [sidebar, setSidebar] = useState(true);

  return (
    <div className="fixed top-0 w-full z-10 bg-[#f0e8dd]">
      <div className="w-320 mx-auto py-5">
        <div className="flex justify-between items-center pr-40">
          <Logo />
          <div className="flex gap-10">
            <Navmenu />
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 bgcolor py-7.5 pb-7 px-10 pr-14 rounded-bl-4xl">
        <Topright setSidebar={setSidebar} sidebar={sidebar} />
      </div>
      <div
        className={`w-26 fixed z-10 right-0 top-0 h-full transition-transform duration-300 pt-20 ${
          sidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Sidebar />
      </div>
    </div>
  );
};

export default Header;
