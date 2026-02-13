import React, { useEffect, useState } from 'react'
import JobCard from './components/JobCard'
import { jobs } from './components/job'

const App = () => {
   let result=jobs;
   result = result.sort((a, b) =>
    a.title.localeCompare(b.title)
  );
  const [type, setType] = useState("")
  const [locations, setLocations] = useState("")
  const [search, setSearch] = useState("")
  const [filterJobs, setFilterJobs] = useState(result)
  useEffect(() => {
   
    
    if (search) {
      result=result.filter((job)=>job.title.toLowerCase().includes(search.toLowerCase()))
    }  if (locations) {
      result=result.filter((job)=>job.location==locations)
    }
    if (type) {
      result=result.filter((job)=>job.type==type)
    }
    
    setFilterJobs(result) 
       
  }, [type,locations,search])
  
  return (
    <div className='p-4 bg-gradient-to-r from-[#0f172a]  to-[#334155] '>
      <h1 className='m-2 font-bold text-4xl text-center bg-gradient-to-b from-green-500 via-yellow-500 to-blue-500 text-transparent bg-clip-text'>Job Listings</h1>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3 '>
     
        <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" className='w-full  rounded   p-2 my-3 shadow-md cursor-pointer bg-amber-50 text-black ' placeholder='Search by job title' />
     
      
      <select className=' w-full  rounded   p-2 my-3 shadow-md  cursor-pointer  bg-amber-50 text-black' name="" id="" value={locations} onChange={(e)=>setLocations(e.target.value)}>
          <option value="">All Locations</option>
        <option value="Remote">Remote</option>
         <option value="On-site">On-site</option>
          <option value="Hybrid">Hybrid</option>
      </select>
   
  
         <select className='w-full  rounded   p-2 my-3 shadow-md  cursor-pointer  bg-amber-50 text-black' name="" id="" value={type} onChange={(e)=>setType(e.target.value)}>
          <option value="" >All Types</option>
        <option value="Full-time">Full-time</option>
         <option value="Internship">Internship</option>
           <option value="Contract">Contract</option>
           <option value="Part-time">Part-time</option>
      </select>

      </div>
      <JobCard filterJobs={filterJobs}/>
    </div>
  )
}

export default App