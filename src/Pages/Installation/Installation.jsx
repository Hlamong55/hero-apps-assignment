import React, { useEffect, useState } from "react";


const formatDownloads = (num) => {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000)}B`;
  if (num >= 1_000_000) return `${(num / 1_000_000)}M`;
  if (num >= 1_000) return `${(num / 1_000)}K`;
  return num.toString();
};



const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);


  // Load installed apps from localStorage
  useEffect(() => {
    const apps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    setInstalledApps(apps);
  }, []);

  // Uninstall app handler
  const handleUninstall = (id) => {
    const newApps = installedApps.filter((a) => a.id !== id);
    setInstalledApps(newApps);
    localStorage.setItem("installedApps", JSON.stringify(newApps));
    alert("App Uninstalled Successfully! ✅");
  };

;

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 bg-gray-100">
      
    <div className='text-center py-8'>
        <h1 className='text-4xl font-bold mb-4'>Your Installed Apps</h1>
        <p className="text-[#627382] text-lg">Explore All Trending Apps on the Market developed by us</p>
    </div>

      <div className="flex justify-between items-center my-5">
        <h2 className="text-xl font-bold ml-1.5">
          {installedApps.length} Apps Installed
        </h2>
        <select className="border px-3 py-1 rounded text-sm text-gray-600">
          <option>Sort By Size</option>
          <option>Sort By Name</option>
        </select>
      </div>

      
      <div className="space-y-5">
        {installedApps.map((app) => (
          <div
            key={app.id}
            className="flex items-center justify-between rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
          >
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded overflow-hidden">
                <img
                  src={app.image || "/placeholder.png"}
                  alt={app.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="font-bold text-lg">{app.title}</h3>
                <div className="flex items-center text-gray-500 gap-4 mt-2">
                  <span className="text-green-500 font-semibold flex gap-1.5 items-center">
                    <img src="/src/assets/icon-downloads.png" alt="" className="w-3.5 h-3.5"/> {formatDownloads(app.downloads).toLocaleString()}
                  </span>
                  <span className="text-orange-500 font-semibold flex gap-1 items-center">
                    <img src="/src/assets/icon-ratings.png" alt="" className="w-3.5 h-3.5"/> {app.ratingAvg || "4.5"}
                  </span>
                  <span className="text-gray-500 font-semibold">{app.size} MB</span>
                </div>
              </div>
            </div>

            
            <button
              onClick={() => handleUninstall(app.id)}
              className="bg-green-400 text-white hover:bg-green-500 font-semibold px-4 py-1.5 rounded"
            >
              Uninstall
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
