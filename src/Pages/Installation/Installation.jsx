import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"

const formatDownloads = (num) => {
 
 if (typeof num !== 'number') return num; 
 if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`;
 if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
 if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
 return num.toString();
};

const Installation = () => {
 const [installedApps, setInstalledApps] = useState([]);
 const [sortOption, setSortOption] = useState('name-asc'); 

 
 useEffect(() => {
 const apps = JSON.parse(localStorage.getItem("installedApps") || "[]");
 setInstalledApps(apps);
 }, []);



 useEffect(() => {
    let sorted = [...installedApps];

    switch (sortOption) {
      case 'size-asc':
        // Size: Low to High (ascending)
        sorted.sort((a, b) => a.size - b.size);
        break;
      case 'size-desc':
        // Size: High to Low (descending)
        sorted.sort((a, b) => b.size - a.size);
        break;
      
      default:
        
        break;
    }

    }, [installedApps]); 


 const handleUninstall = (id) => {
  const newApps = installedApps.filter((a) => a.id !== id);
  setInstalledApps(newApps);
  localStorage.setItem("installedApps", JSON.stringify(newApps));

  toast.success("Uninstall Succesful!", {
   position: "top-center",
  autoClose: 5000,
   hideProgressBar: false,
  closeOnClick: false,
  pauseOnHover: true,
 draggable: true,
 progress: undefined,
 theme: "light",
 });
 };
  
  
  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  }

  
  const getSortedApps = () => {
    let sorted = [...installedApps];

    switch (sortOption) {
      case 'size-asc':
        sorted.sort((a, b) => a.size - b.size);
        break;
      case 'size-desc':
        sorted.sort((a, b) => b.size - a.size);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        // default to name ascending if no option is selected
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return sorted;
  }
  
  const appsToDisplay = getSortedApps();


 return (
 <div className="max-w-6xl mx-auto px-4 py-14 bg-gray-100">
 <ToastContainer></ToastContainer>
<div className="text-center py-8">
 <h1 className="text-4xl font-bold mb-4">My Installed Apps</h1>
 <p className="text-[#627382] text-lg">
 Explore All Trending Apps on the Market developed by us
 </p>
 </div>

 <div className="flex justify-between items-center my-5">
 <h2 className="text-xl font-bold ml-1.5">
 {installedApps.length} Apps Installed
 </h2>
        
 <select 
            value={sortOption} 
            onChange={handleSortChange} 
            className="border px-2 py-1 rounded text-sm text-gray-600"
        >
 <option value="size-desc">Sort By Size (High-Low)</option>
 <option value="size-asc">Sort By Size (Low-High)</option>
        
 </select>
 </div>

 <div className="space-y-5">
       
 {appsToDisplay.map((app) => ( 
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
 <img
 src="/src/assets/icon-downloads.png"
 alt=""
 className="w-3.5 h-3.5"
 />{" "}
 {formatDownloads(app.downloads).toLocaleString()}
 </span>
 <span className="text-orange-500 font-semibold flex gap-1 items-center">
 <img
 src="/src/assets/icon-ratings.png"
 alt=""
 className="w-3.5 h-3.5"
/>{" "}
 {app.ratingAvg || "4.5"}
 </span>
 <span className="text-gray-500 font-semibold">
 {app.size} MB
</span>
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