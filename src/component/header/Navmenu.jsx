import React from "react";
import { NavLink } from "react-router-dom";

export const Navmenu = () => {
  return (
    <div>
      <ul className="flex gap-8">
        <li>
          <NavLink to="/" className="py-1">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/news" className="py-1">
            News
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="py-1">
            Contact
          </NavLink>
        </li>
      </ul>
    </div>
  );
};
