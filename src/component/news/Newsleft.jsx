import { useEffect, useState } from "react";

const Newsleft = () => {
  const [newsdetails, setNewsdetials] = useState([]);
  const details = async () => {
    const response = await fetch(
      "https://newsapi.org/v2/everything?q=tesla&from=2025-11-12&sortBy=publishedAt&apiKey=f0f174346f554b9dab89283fdf8a4552"
    );
    const data = await response.json();

    setNewsdetials(data.articles);
  };
  useEffect(() => {
    details();
  }, []);
  return (
    <div>
      <h2 className="text-4xl font-medium leading-12">
        Elon Musk delusionally claims Waymo ‘never had a chance’ against Tesla
      </h2>
      <div className="flex gap-5 items-center py-5">
        <p className="bgcolor text-white py-1 px-3 text-sm rounded">Author</p>
        <p>Dec 10 2025 - 8:37 am PT</p>
      </div>
      <div className="mb-10">
        <img
          src="https://i0.wp.com/electrek.co/wp-content/uploads/sites/3/2025/10/Tesla-Robotaxi-hero.png?w=1500&quality=82&strip=all&ssl=1"
          className="w-full h-100 object-cover rounded-lg"
        />
      </div>
      <p className="text-2xl">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint voluptatem
        itaque eius aspernatur distinctio quo hic recusandae voluptates sapiente
        cum cupiditate, vitae asperiores et fuga obcaecati ipsum maxime sed
        dignissimos!
      </p>
      <span className="w-1/2 h-1 bgcolor inline-block my-2"></span>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
        harum minima delectus recusandae facere deleniti, aliquam commodi!
        Inventore consequatur veritatis ad repellat ratione soluta? Minus
        similique quis reiciendis delectus inventore.
      </p>
    </div>
  );
};

export default Newsleft;
