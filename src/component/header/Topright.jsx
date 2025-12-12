import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";

export default function Topright({ setSidebar, sidebar }) {
  return (
    <div>
      <ul className="flex gap-10 text-3xl font-medium text-white relative z-11">
        <Link to="/">
          <CiSearch />
        </Link>
        <Link to="/" className="relative">
          <CiShoppingCart />
          <p className="absolute  top-0 right-0 text-xs color rounded-full bg-white w-3.5 h-3.5 text-center leading-[14px] inline-block font-normal">
            5
          </p>
        </Link>
        <button onClick={() => setSidebar(!sidebar)}>
          <HiOutlineBars3BottomRight />
        </button>
      </ul>
    </div>
  );
}
