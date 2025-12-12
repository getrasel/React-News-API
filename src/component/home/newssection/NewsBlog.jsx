import React, { useEffect, useState } from "react";
import Title from "../../Title";
import { Link } from "react-router-dom";
import Newssection from "./newssection";

export default function NewsBlog() {
  const [limit, setLimit] = useState(6);
  const [news, setNews] = useState([]);
  const newsapi = async () => {
    const response = await fetch(
      "https://newsapi.org/v2/everything?q=tesla&from=2025-11-12&sortBy=publishedAt&apiKey=f0f174346f554b9dab89283fdf8a4552"
    );
    const data = await response.json();
    setNews(data.articles);
    console.log(data.articles);
  };
  useEffect(() => {
    newsapi();
  }, []);
  return (
    <>
      <div className="w-320 mx-auto  mb-20">
        <Title title="Latest News" />
        <div className="grid grid-cols-2 gap-5">
          {news.slice(0, limit).map((allnews, index) => {
            return (
              <Link
                to={allnews.url}
                key={index}
                target="_blank"
                className="flex items-center relative rounded-xl overflow-hidden border-[#9f700e] border-1"
              >
                <Newssection
                  index={index}
                  urlToImage={allnews.urlToImage}
                  url={allnews.urlToImage}
                  author={allnews.author}
                  title={allnews.title}
                  publishedAt={allnews.publishedAt}
                  description={allnews.description}
                />
              </Link>
            );
          })}
        </div>
        {limit < news.length && (
          <button
            onClick={() => setLimit(limit + 6)}
            className="bgcolor py-3 px-8 text-white rounded-md block mx-auto mt-10 shadow"
          >
            Load More
          </button>
        )}
        {/* <Newssection /> */}
      </div>
    </>
  );
}
