import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Latestnews = () => {
  const [latest, setLatest] = useState([]);
  const LatestNews = async () => {
    const response = await fetch(
      "https://newsapi.org/v2/everything?q=tesla&from=2025-11-12&sortBy=publishedAt&apiKey=f0f174346f554b9dab89283fdf8a4552"
    );
    const data = await response.json();
    setLatest(data.articles);
    console.log(data.articles);
  };
  useEffect(() => {
    LatestNews();
  }, []);
  return (
    <div className="mt-40.5 px-5 bigbg h-full py-5 rounded-lg">
      <h2 className="!text-white text-4xl font-medium">Latest News</h2>
      {latest.map((latestnews, index) => {
        return (
          <Link to="" key={index} className="flex flex-col gap-8">
            <div className="flex gap-3 mt-5">
              <img
                src={latestnews.urlToImage}
                className="w-30 h-20 object-cover rounded-md"
              />
              <div className="flex items-center flex-col gap-2">
                <h4 className="!text-white font-medium leading-4.5 text-sm line-clamp-3">
                  {latestnews.title}
                </h4>
                <div className="flex gap-2 justify-between items-center w-full">
                  <p className="text-xs !text-gray-300">{latestnews.author}</p>
                  <p className="text-xs !text-white">
                    {new Date(latestnews.publishedAt).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
