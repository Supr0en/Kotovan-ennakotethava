import { useEffect, useState } from "react"
import type { job_checklistProps } from "../helpers/types"
import { fetchChecklistWithId } from "../helpers/api"
import { Link, useParams } from "react-router"

export default function ChecklistPage() {
   const { id } = useParams<{ id: string }>();
   const [checklist, setChecklist] = useState<job_checklistProps[]>([])
   const [submittableList, setInSubmittableList] = useState<number[]>([]);

   useEffect(() => {
      const loadChecklist = async () => {
         const data = await fetchChecklistWithId(Number(id))
         setChecklist(data ?? [])
      }
      void loadChecklist()
   }, [])
   return (
      <>
         <div>
            <Link to="/">Log-out</Link>
         </div>
         <h2>Word Checklist</h2>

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
                        <td>{task.completed ? 'Done' : 'Not done'}</td>
                        <td>
                           { localStorage.getItem("minidemoRole") == "manager" ? 
                              <input type="button" value="approv" /> : 
                              <input type="button" value="submit" onClick={() => setInSubmittableList([...submittableList, task.checklistId])} />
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
