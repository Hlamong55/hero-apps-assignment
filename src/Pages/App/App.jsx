import React from "react";

const App = ({ singleApp }) => {
  const { image, title, downloads, ratingAvg } = singleApp;

  return (
     
    <div className="bg-white rounded shadow-sm p-4 w-[250px] hover:shadow-md transition-all duration-200 ml-3">
      
      {/* image section */}
      <figure className="flex items-center justify-center w-full h-[200px] bg-gray-100 rounded">
        <img
          src={image}
          alt={title}
          // ছবির সাইজ w-[120px] h-[120px] স্কোয়ার করে object-contain ব্যবহার করা হয়েছে। 
          // এতে লোগোটি কেন্দ্রে বড় ও স্পষ্ট দেখাবে।
          className="w-[200px] h-[150px] object-contain " 
        />
      </figure>

      {/* title */}
      <h2 className="text-xl font-bold text-gray-800 text-center mt-2">
        {title}
      </h2>

      {/* downloads and ratings */}
      <div className="flex justify-between items-center mt-4 font-medium">
        {/* Downloads */}
        <div className="bg-green-50 text-green-600 px-2 py-1 rounded flex items-center gap-1">
          <img
            src="/src/assets/icon-downloads.png"
            alt=""
            className="w-3 h-3"
          />
          <span>{downloads >= 1000000000 ? `${downloads / 1000000000}B+` : downloads >= 1000000 ? `${downloads / 1000000}M+` : downloads}</span>
        </div>
        {/* Ratings */}
        <div className="bg-orange-50 text-orange-600 px-2 py-1 rounded flex items-center gap-1">
          <img
            src="/src/assets/icon-ratings.png"
            alt=""
            className="w-3 h-3"
          />
          <span>{ratingAvg}</span>
        </div>
      </div>
    </div>
  );
};

export default App;