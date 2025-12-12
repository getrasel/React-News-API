import Newsleft from "../component/news/newsleft";
import { Latestnews } from "../component/news/latestnews";
import { useParams } from "react-router-dom";

function News() {
  return (
    <div>
      <div className="w-320 mx-auto flex justify-between py-50 gap-8">
        <div className="flex-2 w-full">
          <Newsleft />
        </div>
        <div className="text-left flex-0.5 flex-1 text-white">
          <Latestnews />
        </div>
      </div>
    </div>
  );
}

export default News;
