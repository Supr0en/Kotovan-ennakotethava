export type jobProps = {
   jobId: number,
   address: string,
   date: string
}
export type job_checklistProps = {
   checklistId: number,
   task: string,
   completed: string
}
export type job_employeesListProps = {
   employeeId: number,
   name: string,
   role: string,
}
export type employeeProps = {
   employeeId: number,
   name: string,
   weeklyHours: number,
   role: string,
}
