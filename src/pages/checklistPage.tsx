import { useEffect, useState } from "react"
import type { job_checklistProps } from "../helpers/types"
import { approveTask, fetchChecklistWithId, submitTask } from "../helpers/api"
import { Link, useParams } from "react-router"

export default function ChecklistPage() {
   const { id } = useParams<{ id: string }>();
   const [checklist, setChecklist] = useState<job_checklistProps[]>([])

   const handleSubmit = async (jobId: number, checklistId: number) => {
      const { message } = await submitTask(jobId, checklistId)
      if (message == undefined) {
         alert("Cannot submit task thats pending or completed")
      } else {
         alert(message)
      }
   }
   const handleApprov = async (jobId: number, checklistId: number) => {
      const { message } = await approveTask(jobId, checklistId)
      if (message == undefined) {
         alert("Cannot approve task thats not pending")
      } else {
         alert(message)
      }
   }

   useEffect(() => {
      const loadChecklist = async () => {
         const data = await fetchChecklistWithId(Number(id))
         setChecklist(data ?? [])
      }
      void loadChecklist()
   }, [])
   return (
      <>
         <div className="nav-bar">
            <Link to="/" className="nav-link">Log-out</Link>
            <Link to={`/job/managment/${id}`} className="nav-link">Previous page</Link>
         </div>
         <h2>Work Checklist</h2>

         <table>
            <thead>
               <th>Area</th>
               <th>Status</th>
               <th>Actions</th>
            </thead>
            <tbody>
               {checklist.map(task => {
                  return (
                     <tr>
                        <td>{task.task}</td>
                        <td>{task.completed}</td>
                        <td>
                           {localStorage.getItem("minidemoRole") == "manager" ?
                              <input onClick={() => handleApprov(Number(id), Number(task.checklistId))} type="button" value="Approv" className={task.completed === "pending" ? "pending" : task.completed === "approved" ? "completed" : ""} /> :
                              <input onClick={() => handleSubmit(Number(id), Number(task.checklistId))} type="button" value="Submit" className={task.completed === "pending" ? "pending" : task.completed === "approved" ? "completed" : ""} />
                           }
                        </td>
                     </tr>
                  )
               })}
            </tbody>
         </table>
      </>
   )
}
