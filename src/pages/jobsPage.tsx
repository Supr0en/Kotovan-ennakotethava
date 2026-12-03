import { useEffect, useState } from "react";
import { fetchJobs, fetchJobsById } from "../helpers/api"
import type { jobProps } from '../helpers/types'
import { Link } from "react-router";

export default function JobsPage() {
   const [jobs, setJobs] = useState<jobProps[]>([]);

   useEffect(() => {
      const loadJobs = async () => {
         if (localStorage.getItem("minidemoRole") != "manager") {
            const employeeId = localStorage.getItem("minidemoEmployeeId")
            const data = await fetchJobsById(Number(employeeId))
            setJobs(data ?? [])
         } else {
            const data = await fetchJobs()
            setJobs(data ?? [])
         }
      }
      void loadJobs()
   }, [])
   return (
      <>
         <div className="nav-bar">
            <Link to="/" className="nav-link">Log-out</Link>
         </div>
         <h2>Job board</h2>
         <div className="job-board">
            {jobs.map(job => (
               <Link className="job-link" key={job.jobId} to={`/job/managment/${job.jobId}`}>
                  <div className="job-card">
                     <p className="address">address: {job.address}</p>
                     <p className="date">Date: {job.date}</p>
                  </div>
               </Link>
            ))}
         </div>
      </>
   )
}
