import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router-dom";
import { SlMouse } from "react-icons/sl";

const Banner = () => {
  return (
    <>
      <div>
        <div className="w-320 mx-auto flex gap-5 items-center h-screen">
          <div className="flex-1">
            <h2 className="text-8xl font-bold text-shadow-lg">
              Online News Portal
            </h2>
            <p className="text-lg py-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil,
              dolorum? Odio, eveniet. Enim quae tempora ea placeat distinctio
              cupiditate perferendis?
            </p>
            <Link to="" className="flex gap-2 items-center text-shadow-lg">
              <span>Explore More</span> <GoArrowRight />
            </Link>
          </div>
          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1635871217036-c18a82b7c0f2?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="rounded-xl w-130 h-90 object-cover mx-auto shadow-2xl"
            />
          </div>
        </div>
        <div className="absolute left-1/2 bottom-10 -translate-x-1/2 flex flex-col items-center gap-2 text-3xl">
          <SlMouse />
        </div>
      </div>
    </>
  );
};

export default Banner;
