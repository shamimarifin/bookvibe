import React from "react";
import bannerImg from "../../assets/book.png";
const Banner = () => {
  return (
    <div className="hero bg-base-200 my-[40px] min-h-[554px]">
      <div className="hero-content flex-col lg:flex-row-reverse w-[80%]">
        <img src={bannerImg}  className="w-[300px]"/>
        <div>
          <h1 className="text-5xl font-bold">Books to freshen up your bookshelf</h1>
          <button className="btn btn-success mt-10">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
