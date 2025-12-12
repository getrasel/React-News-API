import React from "react";
import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <div>
      <Link to="">
        <img
          src="https://png.pngtree.com/png-vector/20230705/ourmid/pngtree-breaking-news-logo-banner-vector-png-image_7444238.png"
          className="w-35 h-12 object-cover"
        />
      </Link>
    </div>
  );
};
