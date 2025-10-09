import React from 'react';
import { Link, Links } from 'react-router';

const AppCollection = ({appCollection}) => {
    // console.log(appCollection);
    const {image, title, ratingAvg, downloads, id} = appCollection;

    return (
       <Link to={`/appDetails/${id}`}>
             
        <div className="bg-white rounded shadow-sm p-4 w-[250px] hover:shadow-md transition-all duration-200 ml-3">
      
      <figure className="flex items-center justify-center w-full h-[200px] bg-gray-100 rounded">
        <img
          src={image}
          alt={title}
          className="w-[200px] h-[150px] object-contain " 
        />
      </figure>

      <h2 className="text-xl font-bold text-gray-800 text-center mt-2">
        {title}
      </h2>

      <div className="flex justify-between items-center mt-4 font-medium">
        <div className="bg-green-50 text-green-600 px-2 py-1 rounded flex items-center gap-1">
          <img
            src="/src/assets/icon-downloads.png"
            alt=""
            className="w-3 h-3"
          />
          <span>{downloads >= 1000000000 ? `${downloads / 1000000000}B+` : downloads >= 1000000 ? `${downloads / 1000000}M+` : downloads}</span>
        </div>
      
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
       </Link>
    );
};

export default AppCollection;