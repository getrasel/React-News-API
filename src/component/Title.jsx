import React from "react";

function Title({ title }) {
  return (
    <div>
      <div className="flex flex-col gap-5 w-200 mx-auto items-center my-18 text-center">
        <h3 className="text-5xl font-medium">{title}</h3>
        <p className="text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui
          provident itaque nesciunt veritatis quas sunt placeat distinctio nisi
          aut nostrum.
        </p>
      </div>
    </div>
  );
}

export default Title;
