import React, { useState, useEffect } from "react";
import { useLoaderData, useParams } from "react-router";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loading from "../../components/Loading";

const AppDetails = () => {
  const { id } = useParams();
  const appId = parseInt(id);
  const data = useLoaderData();
  const [singleApp, setSingleApp] = useState(null);
  const [install, setInstall] = useState(false);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    if (data && Array.isArray(data)) {
      const foundApp = data.find((sinApp) => sinApp.id === appId);
      setSingleApp(foundApp || null);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [data, appId]);

  
  if (loading) {
    return <Loading />;
  }

  
  if (!singleApp) {
    return <p className="text-center mt-10 text-red-500">App Not Found</p>;
  }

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


  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    if (!installedApps.some((a) => a.id === singleApp.id)) {
      installedApps.push(singleApp);
      localStorage.setItem("installedApps", JSON.stringify(installedApps));
      setInstall(true);

    
      toast.success(" Install Successful!", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      toast.info("Already Installed!", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  return (
    <div className="bg-gray-100">
     
      <ToastContainer />

      <div className="flex flex-col md:flex-row gap-14 pt-10 items-center px-10">
        <div className="w-[250px] h-[250px]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p>
            Developed by{" "}
            <span className="text-purple-600 font-medium">{companyName}</span>
          </p>

          <div className="border-t-2 border-gray-300 mt-5"></div>

          <div className="flex text-xs gap-14 mt-5">
            
            <div className="space-y-1">
              <img src="/src/assets/icon-downloads.png" alt="" className="w-7 h-7" />
              <p>Downloads</p>
              <span className="text-3xl font-bold">
                {downloads >= 1_000_000_000
                  ? `${(downloads / 1_000_000_000)}B+`
                  : downloads >= 1_000_000
                  ? `${(downloads / 1_000_000)}M+`
                  : downloads.toLocaleString()}
              </span>
            </div>

            
            <div className="space-y-1">
              <img src="/src/assets/icon-ratings.png" alt="" className="w-7 h-7" />
              <p>Average Rating</p>
              <span className="text-3xl font-bold">{ratingAvg}</span>
            </div>

            
            <div className="space-y-1">
              <img src="/src/assets/icon-review.png" alt="" className="w-7 h-7" />
              <p>Total Reviews</p>
              <span className="text-3xl font-bold">
                {reviews >= 1_000_000_000
                  ? `${(reviews / 1_000_000_000)}B+`
                  : reviews >= 1_000_000
                  ? `${(reviews / 1_000_000)}M+`
                  : reviews >= 1_000
                  ? `${(reviews / 1_000)}K+`
                  : reviews.toLocaleString()}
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

      {/* Ratings Chart */}
      <div className="p-5 overflow-x-auto">
        <h2 className="text-2xl font-semibold m-3">Ratings</h2>
        <BarChart
          width={1000}
          height={350}
          layout="vertical"
          data={[...(ratings || [])].reverse()}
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
