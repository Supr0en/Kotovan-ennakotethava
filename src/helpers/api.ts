export const onSubmitEvent = async (id: number | undefined, password: string | undefined) => {
   if (!Number.isInteger(id) || !password) {
      console.error('Employee ID and password are required')
      return
   }
   try {
      const response = await fetch('/api/login', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ employeeId: id, password: password }),
      })
      const data = await response.json()
      console.log('Login response:', response.status, data)
      localStorage.setItem("minidemoRole", data.role)
      localStorage.setItem("minidemoEmployeeId", data.employeeId)
      if (!response.ok) {
         console.log(data.error)
         return
      }
      return data
   } catch (error) {
      console.error('login request failed: ', error);
   }
}

export const fetchJobs = async () => {
   try {
      const response = await fetch('/api/jobs', {
         method: 'GET',
      })
      if (!response.ok) {
         throw new Error(`Request failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while fetching jobs', error)
      return undefined
   }
}
export const fetchJobsById = async (employeeId: number) => {
   try {
      const response = await fetch(`/api/jobs/${employeeId}`, {
         method: 'GET',
      })
      if (!response.ok) {
         throw new Error(`Request failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while fetching jobs', error)
      return undefined
   }
}

export const fetchJobById = async (jobId: number) => {
   try {
      const response = await fetch(`/api/job/${jobId}`, {
         method: 'GET',
      })
      if (!response.ok) {
         throw new Error(`Request failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while fetching jobs', error)
      return undefined
   }
}

export const fetchChecklistWithId = async (jobId: number) => {
   try {
      const response = await fetch(`/api/jobs/${jobId}/checklist`, { method: 'GET' })
      if (!response.ok) {
         throw new Error(`Request failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while fetching checklist with id', error)
      return undefined
   }
}

export const fetchEmployeesInJob = async (jobId: number) => {
   try {
      const response = await fetch(`/api/employees/ByJobId/${jobId}`, { method: 'GET' })
      if (!response.ok) {
         throw new Error(`Request failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while fetching employees in a job', error)
      return undefined
   }
}

export const fetchEmployees = async () => {
   try {
      const response = await fetch(`/api/employees`, { method: 'GET' })
      if (!response.ok) {
         throw new Error(`removing failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while removing employee from job', error)
      return undefined
   }
}
export const removeEmployeeFromJob = async (jobId: number, employeeId: number) => {
   try {
      const response = await fetch(`/api/job-employees/ByJobId/${jobId}/remove/${employeeId}`, { method: 'DELETE' })
      if (!response.ok) {
         throw new Error(`removing failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while removing employee from job', error)
      return undefined
   }
}
export const addEmployeeToJob = async (jobId: number, employeeId: number) => {
   try {
      const response = await fetch(`/api/job-employees/ByJobId/${jobId}/add/${employeeId}`, { method: 'POST' })
      if (!response.ok) {
         throw new Error(`removing failed: ${response.status}`)
      }
      return response.json()
   } catch (error) {
      console.log('Error while adding employee to job', error)
      return undefined
   }
}
