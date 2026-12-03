import { useEffect, useState } from "react"
import type { employeeProps, job_employeesListProps, jobProps } from "../helpers/types";
import { addEmployeeToJob, fetchEmployees, fetchEmployeesInJob, fetchJobById, removeEmployeeFromJob } from "../helpers/api";
import { useParams, Link } from "react-router";

export default function JobManagmentPage() {
   const { id } = useParams<{ id: string }>();
   const [employees, setEmployees] = useState<job_employeesListProps[]>([]);
   const [jobDetails, setJobDetails] = useState<jobProps>();
   const [availableEmployees, setAvailableEmployees] = useState<employeeProps[]>([])
   const [selectedEmployeeId, setSelectedEmployeeId] = useState<number>(0)

   const handleAddEmployee = async () => {
      try {
         const { message } = await addEmployeeToJob(Number(id), selectedEmployeeId)
         if (message != undefined) {
            alert(message)
         } else {
            alert(`Succesfully added employee`)
         }
         const updatedEmployees = await fetchEmployeesInJob(Number(id))
         setEmployees(updatedEmployees ?? employees)
      } catch (error) {
         console.log(error)
      }
   }
   const handleRemoveEmployee = async (employeeId: number, employeeName: string) => {
      const text = `You are going to remove ${employeeName} from this job!`
      try {
         if (confirm(text) == true) {
            removeEmployeeFromJob(Number(id), employeeId)
            const updatedEmployees = await fetchEmployeesInJob(Number(id))
            setEmployees(updatedEmployees ?? employees)
         } else {
            return
         }
      } catch (error) {
         console.log(error)
      }
   }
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
      const loadAvailableEmployees = async () => {
         const availableEmployees = await fetchEmployees()
         setAvailableEmployees(availableEmployees)
      }
      void loadAvailableEmployees()
   }, [])

   return (
      <>
         <div className="nav-bar">
            <Link to="/" className="nav-link">Log-out</Link>
            <Link to="/jobs" className="nav-link">Previous page</Link>
         </div>
         <h2>Job Managment</h2>
         <div className="information-header">
            <h3>Location: {jobDetails?.address}</h3>
            <h3>Date: {jobDetails?.date}</h3>
         </div>
         <div>
            <h3>Employee list at job</h3>
            <table>
               <thead>
                  <tr>
                     <th>Employee's name</th>
                     <th>Status</th>
                     <th>Role</th>
                     {localStorage.getItem("minidemoRole") == "manager" ?
                        <th>Actions</th> : <></>
                     }
                  </tr>
               </thead>
               <tbody>
                  {employees.map(employee => (
                     <tr key={employee.employeeId}>
                        <td>{employee.name}</td>
                        <td>{employee.status}</td>
                        <td>{employee.role}</td>
                        {localStorage.getItem("minidemoRole") == "manager" ? <td><button onClick={() => handleRemoveEmployee(employee.employeeId, employee.name)}>Remove</button></td> : <></>}
                     </tr>
                  ))}
                  {localStorage.getItem("minidemoRole") == "manager" ?

                     <tr>
                        <td>
                           <select onChange={event => setSelectedEmployeeId(Number(event.target.value))} >
                              {availableEmployees.map(employee => (
                                 <option key={employee.employeeId} value={Number(employee.employeeId)}>{employee.name}</option>
                              ))}
                           </select>
                        </td>
                        <td></td>
                        <td></td>
                        <td><button onClick={() => handleAddEmployee()}>Add</button></td>
                     </tr> : <></>
                  }
               </tbody>
            </table>
            <Link to={`/job/checklist/${id}`} className="checklist-link"><h3>Move to checklist</h3></Link>
         </div>

      </>
   )
}
