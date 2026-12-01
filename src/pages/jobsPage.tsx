import { useEffect, useState } from "react";
import { fetchJobs } from "../helpers/api"
import type { jobProps } from '../helpers/types'
import { Link } from "react-router";

export default function JobsPage() {
   const [jobs, setJobs] = useState<jobProps[]>([]);

   useEffect(() => {
      const loadJobs = async () => {
         const data = await fetchJobs()
         setJobs(data ?? [])
      }
      void loadJobs()
   }, [])
   return (
      <>
         <div>
            <Link to="/">Log-out</Link>
         </div>
         <h2>Job board</h2>
         <div className="job-board">
            {jobs.map(job => (
               <Link to={`/job/managment/${job.jobId}`}>
                  <div className="job-card" key={job.jobId}>
                     <p className="address">address: {job.address}</p>
                     <p className="date">Date: {job.date}</p>
                  </div>
               </Link>
            ))}
         </div>
      </>
   )
}
