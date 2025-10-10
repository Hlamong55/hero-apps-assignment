import React, { Suspense, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import AppCollection from "../AppCollection/AppCollection";
import Loading from "../../components/Loading";

const AllApps = () => {
  const allAppsData = useLoaderData();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  let filteredApps = allAppsData.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  const NoAppFound = () => (
    <div className="col-span-full flex flex-col items-center justify-center py-20">
      <img
        src="/src/assets/App-Error.png"
        alt=""
        className="w-[450px] h-[300px]"
      />
      <button
        onClick={() => navigate("/")}
        className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-none px-9 mt-5"
      >
        Go Back To Home!
      </button>
    </div>
  );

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
          ({filteredApps.length}) Apps Found
        </h3>
        <div>
          <input
            type="text"
            placeholder="Search Apps..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-14">
        <Suspense fallback={<Loading />}>
          {filteredApps.length > 0
            ? filteredApps.map((appCollection) => (
                <AppCollection
                  key={appCollection.id}
                  appCollection={appCollection}
                />
              ))
            : <NoAppFound />}
        </Suspense>
      </div>
    </div>
  );
};

export default AllApps;
