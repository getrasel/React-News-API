import { Link } from "react-router-dom";

const Newssection = (props) => {
  return (
    <>
      <img src={props.urlToImage} className="w-1/2 h-70 object-cover" />
      <div
        className="flex flex-1 flex-col gap-2 relative h-full bg-cover"
        style={{ backgroundImage: `url(${props.url})` }}
      >
        <div className="absolute backdrop-blur-xl bg-[#573b01]/38 w-full h-full z-0 top-0 left-0"></div>
        <div className="flex flex-1 justify-center flex-col gap-2  h-full relative z-5 px-5">
          <div
            className="flex gap-5 bg-[#573b01]/50 rounded-md px-2 py-1 items-center justify-between
                    "
          >
            <h4 className=" !text-gray-100 text-sm">{props.author}</h4>
            <p className="text-xs !text-gray-200">
              {new Date(props.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <h3 className="text-xl font-normal line-clamp-3 !text-white">
            {props.title}
          </h3>
          <p className="text-sm line-clamp-3 !text-gray-200">
            {props.description}
          </p>
        </div>
      </div>
    </>
  );
};

export default Newssection;
