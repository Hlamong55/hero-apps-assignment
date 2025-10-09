import React, { Suspense } from "react";
import { useLoaderData } from "react-router";
import AppCollection from "../AppCollection/AppCollection";

const AllApps = () => {
  const allAppsData = useLoaderData();
//   console.log(allAppsData);

  return (
    <div className="bg-gray-100 space-y-12">
      <div className="text-center pt-20">
        <h1 className="text-4xl font-bold mb-5">Our All Applications</h1>
        <p>
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between px-5">
        <h3 className="text-2xl font-semibold ">
          ({allAppsData.length}) Apps Found
        </h3>
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Search" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-14">
        <Suspense fallback={<span>Loading...</span>}>
          {allAppsData.map((appCollection) => (
            <AppCollection
              key={appCollection.id}
              appCollection={appCollection}
            ></AppCollection>
          ))}
        </Suspense>
      </div>
    </div>
  );
};

export default AllApps;
