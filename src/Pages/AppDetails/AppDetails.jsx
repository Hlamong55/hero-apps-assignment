import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const AppDetails = () => {
  const { id } = useParams();
  const appId = parseInt(id);
  const data = useLoaderData();

  if (!data || !Array.isArray(data)) {
     return <p className="text-center mt-10 text-red-500">Loading App Data...</p>;
  }

  const singleApp = data.find((sinApp) => sinApp.id === appId);

  const [install, setInstall] = useState(false);


  if (!singleApp) {
    return <p className="text-center mt-10 text-red-500">App Not Found</p>;}


  const {
    title,
    image,
    companyName,
    downloads,
    ratingAvg,
    reviews,
    size,
    ratings,
    description,
  } = singleApp;

  useEffect(() => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    if (installedApps.some(a => a.id === singleApp.id)) {
      setInstall(true);
    }
  }, [singleApp.id]);

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    if (!installedApps.some(a => a.id === singleApp.id)) {
      installedApps.push(singleApp);
      localStorage.setItem("installedApps", JSON.stringify(installedApps));
      setInstall(true);
    }
  };

  return (
    <div className="bg-gray-100">
      <div className="flex gap-14 pt-10 items-center px-10">
        <div className="w-[320px] h-[350px]">
          <img src={image} alt={title} className="w-full h-full object-cover rounded" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p>
            Developed by <span className="text-purple-600 font-medium">{companyName}</span>
          </p>
          <div className="border-t-2 border-gray-300 mt-5"></div>

          <div className="flex text-xs gap-14 mt-5">
            <div className="space-y-1">
              <img src="/src/assets/icon-downloads.png" alt="" className="w-7 h-7" />
              <p>Downloads</p>
              <span className="text-3xl font-bold">
                {downloads >= 1000000000
                  ? `${(downloads / 1000000000).toFixed(1)}B+`
                  : downloads >= 1000000
                  ? `${(downloads / 1000000).toFixed(1)}M+`
                  : downloads}
              </span>
            </div>

            <div className="space-y-1">
              <img src="/src/assets/icon-ratings.png" alt="" className="w-7 h-7" />
              <p>Average Ratings</p>
              <span className="text-3xl font-bold">{ratingAvg}</span>
            </div>

            <div className="space-y-1">
              <img src="/src/assets/icon-review.png" alt="" className="w-7 h-7" />
              <p>Total Reviews</p>
              <span className="text-3xl font-bold">
                {reviews >= 1000000000
                  ? `${(reviews / 1000000000).toFixed(1)}B+`
                  : reviews >= 1000000
                  ? `${(reviews / 1000000).toFixed(1)}M+`
                  : reviews >= 1000
                  ? `${(reviews / 1000).toFixed(1)}K+`
                  : reviews}
              </span>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={install}
            className={`font-semibold px-5 py-2.5 rounded mt-7 ${
              install
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-400 text-white hover:bg-green-500"
            }`}
          >
            {install ? "Installed ✅" : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>

      <div className="border-t-2 border-gray-300 mt-5"></div>

      <div className="p-5">
        <h2 className="text-2xl font-semibold m-3">Ratings</h2>
        <BarChart
          width={1100}
          height={350}
          layout="vertical"
          data={[...ratings].reverse()}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip formatter={(value) => value.toLocaleString()} />
          <Bar dataKey="count" fill="#FF8811" barSize={30} />
        </BarChart>
      </div>

      <div className="border-t-2 border-gray-300 mt-3 p-5">
        <h2 className="text-2xl font-semibold mb-2">Description</h2>
        <p className="ml-3">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
