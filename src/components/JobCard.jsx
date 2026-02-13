import React from "react";

const JobCard = ({filterJobs}) => {
  return (
    <div className="w-full grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filterJobs.map((data) => {
       

        return (
          <div className="rounded   p-4 my-3 shadow-md bg-yellow-300 flex flex-col gap-4  ">
            <h1 className="py-2  text-2xl font-bold">{data.title}</h1>
            <p className=" py-2 text-xl bg-gray-200 inline-block  p-4 rounded-full text-center ">{data.company}</p>
            <div className="flex justify-between">
              <p className="bg-black py-2 rounded-full px-4 text-white">{data.location}</p> <p className="bg-black py-2 rounded-full px-4 text-white">{data.type}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default JobCard;
