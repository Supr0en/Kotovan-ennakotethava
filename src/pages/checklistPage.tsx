import { useEffect, useState } from "react"
import type { job_checklistProps } from "../helpers/types"
import { fetchChecklistWithId } from "../helpers/api"
import { useParams } from "react-router"

export default function ChecklistPage() {
   const { id } = useParams<{ id: string }>();
   const [checklist, setChecklist] = useState<job_checklistProps[]>([])

   useEffect(() => {
      const loadChecklist = async () => {
         const data = await fetchChecklistWithId(Number(id))
         setChecklist(data ?? [])
      }
      void loadChecklist()
   }, [])
   return (
      <>
         <h2>Checklist</h2>
         <div id="checklist-board">
            {checklist.map(task => (
               <div className="task-row">
                  <input type="checkbox" checked={Boolean(task.completed)}/>
                  <p>Area: {task.task} Status: {task.completed ? 'Done' : 'Not done'}</p>
               </div>
            ))}
         </div>
      </>
   )
}
