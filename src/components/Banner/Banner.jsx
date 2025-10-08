import React from "react";
import './Banner.css';

const Banner = () => {
  return (
    <div className="bg-gray-100 pt-16">
      <div className="text-5xl font-bold text-center">
        <h1>We Build</h1>
        <h1>
          <span className="text-purple-500">Productive</span> Apps
        </h1>
      </div>
      <div className="text-center text-[#627382] mt-5">
        <p>
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
      </div>
      <div className="flex gap-5 justify-center mt-8">
        <button className="btn border border-gray-300">
          <a
            href="https://play.google.com/store/games?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-bold"
          >
           <img src="/src/assets/fi_16076057.png" alt="" className="h-6 w-6"/> Google Play
          </a>
        </button>
        <button className="btn border border-gray-300">
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-bold"
          >
           <img src="/src/assets/fi_5977575.png" alt="" className="h-6 w-6"/> Play Store
          </a>
        </button>
      </div>

    <div className="mt-10">
         <img src="/src/assets/hero.png" alt="" className="w-[450px] md:w-[650px] md:h-[350px] mx-auto"/>
    </div>

    <div className="text-white border-none bg-gradient-to-r from-[#632EE3] to-[#9F62F2] pt-14">
        <h1 className="text-3xl font-bold text-center">Trusted by Millions, Built for You</h1>
        <div className="md:flex justify-around py-10 px-40 space-y-5 text-center">
            <div>
                <p className="small">Total Downloads</p>
                <h1 className="middle">29.6M</h1>
                <p className="small">21% more than last month</p>
            </div>
            <div>
                <p className="small">Total Reviews</p>
                <h1 className="middle">906K</h1>
                <p className="small">46% more than last month</p>
            </div>
            <div>
                <p className="small">Active Apps</p>
                <h1 className="middle">132+</h1>
                <p className="small">31 more will Launch</p>
            </div>
        </div>
    </div>

    </div>
  );
};

export default Banner;
