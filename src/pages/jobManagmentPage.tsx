import { useEffect, useState } from "react"
import type { job_employeesListProps, jobProps } from "../helpers/types";
import { fetchEmployeesInJob, fetchJobById } from "../helpers/api";
import { useParams } from "react-router";

export default function JobManagmentPage() {
   const { id } = useParams<{ id: string }>();
   const [employees, setEmployees] = useState<job_employeesListProps[]>([]);
   const [jobDetails, setJobDetails] = useState<jobProps>();
   useEffect(() => {
      const loadJobDetails = async () => {
         const details = await fetchJobById(Number(id))
         setJobDetails(details ?? {})
      }
      void loadJobDetails()
      const loadEmployees = async () => {
         const data = await fetchEmployeesInJob(Number(id))
         setEmployees(data ?? [])
      }
      void loadEmployees()

   }, [])

   return (
      <>
         <h2>Job Managment</h2>
         <div className="information-header">
            <h3>Location: {jobDetails?.address}</h3>
            <h3>Date: {jobDetails?.date}</h3>
         </div>
         <div>
            <h3>Employee list at job</h3>
            <table>
               <tr>
                  <thead>Employee name</thead>
               </tr>
               {employees.map(employee => (
                  <tr key={employee.employeeId}>
                     <td>{employee.name}</td>
                     <td><button>Remove</button></td>
                  </tr>
               ))}
               <tr>
                  <td>Add a shift</td>
                  <td><button>Add</button></td>
               </tr>
            </table>
         </div>

      </>
   )
}
