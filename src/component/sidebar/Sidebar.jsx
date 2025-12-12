import { CiFacebook } from "react-icons/ci";
import { CiInstagram } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { AiOutlinePinterest } from "react-icons/ai";

const Sidebar = () => {
  return (
    <div className="text-white bgcolor flex gap-20  flex-col items-center justify-center h-full">
      <ul className="flex  flex-1 flex-col gap-5 w-full items-center justify-end">
        <li className="w-full text-center">
          <a href="#" className="border-b-1 block">
            01
          </a>
        </li>
        <li>
          <a href="#">02</a>
        </li>
        <li>
          <a href="#">03</a>
        </li>
        <li>
          <a href="#">04</a>
        </li>
        <li>
          <a href="#">05</a>
        </li>
      </ul>
      <ul className="flex justify-end gap-6 flex-col text-2xl  flex-1">
        <li>
          <a href="#">
            <CiFacebook />
          </a>
        </li>
        <li>
          <a href="#">
            <CiInstagram />
          </a>
        </li>
        <li>
          <a href="#">
            <CiLinkedin />
          </a>
        </li>
        <li>
          <a href="#">
            <AiOutlinePinterest />
          </a>
        </li>
        <li>
          <a href="#"></a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
