import { useEffect, useState } from "react";
import { fetchJobs } from "../helpers/api"
import type { jobProps } from '../helpers/types'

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
         <h2>Job board</h2>
         <div className="job-board">
            {jobs.map(job => (
               <div className="job-card" key={job.jobId}>
                  <p className="address">address: {job.address}</p>
                  <p className="date">Date: {job.date}</p>
               </div>
            ))}
         </div>
      </>
   )
}
