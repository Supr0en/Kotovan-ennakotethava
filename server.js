import express from 'express'
import db from './database.js'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(express.json())

app.use(express.static(path.join(__dirname, 'dist')))

app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next()
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const port = process.env.PORT || 3000
app.listen(port, '0.0.0.0', () => {
  console.log(`Express listening on port ${port}`)
})

app.post('/api/login', (request, response) => {
   const employeeId = Number(request.body?.employeeId);
   const password = request.body?.password;

   const employee = db.prepare(`
      SELECT employeeId, name, password, role
      FROM employees
      WHERE employeeid = ?
   `).get(employeeId);

   if (!employee || employee.password !== password) {
      return response.status(401).json({ error: 'employee id or password is invalid' })
   }

   return response.json({
      employeeId: employee.employeeId,
      name: employee.name,
      role: employee.role
   });
})

app.get('/api/employees', (_request, response) => {
   try {
      const employeeList = db.prepare('SELECT employeeId, name, status, role FROM employees').all()
      response.json(employeeList)
   } catch (error) {
      console.error(error)
      return response.status(400).json({ error: 'emloyeelist is anavailable' })
   }
})

app.get('/api/employees/ByJobId/:id', (request, response) => {
   const jobId = Number(request.params.id)

   if (!Number.isInteger(jobId) || jobId < 1) {
      return response.status(400).json({ error: 'Invalid job ID' })
   }
   try {
      const employeeList = db.prepare(`
         SELECT e.employeeId, e.name, e.role, e.status
         FROM job_employees AS je
         join employees AS e ON e.employeeId = je.employeeId
         WHERE je.jobId = ?
      `).all(jobId)
      response.json(employeeList)
   } catch (error) {
      console.error(error)
      return response.status(500).json({ error: 'could not fetch job employees' })
   }
})

app.delete('/api/job-employees/ByJobId/:jobId/remove/:id', (request, response) => {
   const jobId = Number(request.params.jobId)
   const employeeId = Number(request.params.id)

   if (!Number.isInteger(jobId) || jobId < 1 || !Number.isInteger(employeeId) || employeeId < 1) {
      return response.status(400).json({ error: 'Invalid job ID' })
   }
   try {
      const result = db.prepare(`
         DELETE FROM job_employees
         WHERE jobId = ? AND employeeId = ?
      `).run(jobId, employeeId)
      response.json(result)
   } catch (error) {
      console.error(error)
      return response.status(500).json({ error: 'could not fetch job employees' })
   }
})

app.post('/api/job-employees/ByJobId/:jobId/add/:id', (request, response) => {
   const jobId = Number(request.params.jobId)
   const employeeId = Number(request.params.id)

   if (!Number.isInteger(jobId) || jobId < 1 || !Number.isInteger(employeeId) || employeeId < 1) {
      return response.status(400).json({ error: 'Invalid job ID' })
   }
   try {
      const job = db.prepare(`
      SELECT jobId, date
      FROM jobs
      WHERE jobId = ?
      `).get(jobId)

      if (!job) {
         return response.status(404).json({ error: 'Job not found' })
      }
      const employeeStatus = db.prepare(`
         SELECT status from employees WHERE employeeId = ?
         `).get(employeeId)
      console.log("employee status" + employeeStatus)
      if (employeeStatus.status == "sick" || employeeStatus.status == "on break"){
         return response.json({ message: "Requested employee is eather sick or on break" })
      }

      const conflict = db.prepare(`
      SELECT j.jobId, j.address
      FROM job_employees AS je
      JOIN jobs AS j ON j.jobId = je.jobId
      WHERE je.employeeId = ?
        AND j.date = ?
        AND j.jobId != ?
      LIMIT 1
      `).get(employeeId, job.date, jobId)

      if (conflict) {
         return response.status(409).json({
            error: 'Employee is already assigned to another job on that date',
            conflictingJob: conflict,
         })
      }
      const employeeList = db.prepare(`
         INSERT OR IGNORE INTO job_employees (jobId, employeeId) VALUES (?, ?)
      `).run(jobId, employeeId)
      response.json(employeeList)
   } catch (error) {
      console.error(error)
      return response.status(500).json({ error: 'could not fetch job employees' })
   }
})



app.get('/api/jobs', (_request, response) => {
   try {
      const jobList = db.prepare('SELECT * FROM jobs').all()
      return response.json(jobList)
   } catch (error) {
      console.error(error)
      return response.status(400).json({ error: 'error while fetching jobs' })
   }
})

app.get('/api/job/:id', (request, response) => {
   const jobId = Number(request.params.id)

   if (!Number.isInteger(jobId) || jobId < 1) {
      return response.status(400).json({ error: 'Invalid job id' })
   }
   try {
      const jobDetails = db.prepare(`SELECT address, date FROM jobs WHERE jobs.jobId = ?`).get(jobId)
      response.json(jobDetails)
   } catch (error) {
      console.error(error)
      return response.status(400).json({ error: 'error while fetching jobs' })
   }
})


app.get('/api/jobs/:employeeid', (request, response) => {
   const employeeId = Number(request.params.employeeid)

   if (!Number.isInteger(employeeId) || employeeId < 1) {
      return response.status(400).json({ error: 'Invalid employee ID' })
   }
   const jobs = db.prepare(`
    SELECT *
    FROM jobs AS j
    JOIN job_employees AS je ON je.jobId = j.jobId
    WHERE je.employeeId = ?
    ORDER BY j.jobId
  `).all(employeeId)

   response.json(jobs)
})

app.get('/api/jobs/:jobid/checklist', (request, response) => {
   const jobId = Number(request.params.jobid);

   if (!Number.isInteger(jobId) || jobId < 1) {
      return response.status(400).json({ error: 'id is invalid' })
   };

   try {
      const job = db.prepare(
         'SELECT jobId FROM jobs WHERE jobId = ?'
      ).get(jobId)

      if (!job) {
         return response.status(404).json({ error: 'Job not found' })
      }

      const tasks = db.prepare(`
      SELECT
        c.checklistId,
        c.task,
        jc.completed
      FROM job_checklist AS jc
      JOIN checklist AS c ON c.checklistId = jc.checklistId
      WHERE jc.jobId = ?
      ORDER BY c.checklistId
    `).all(jobId)

      response.json(tasks)
   } catch (error) {
      console.error(error)
      response.status(500).json({ error: 'Error while fetching job checklist' })
   }
});

app.post('/api/job_checklist/:jobid/approve/:checklistid', (request, response) => {
   const jobId = Number(request.params.jobid)
   const checklistId = Number(request.params.checklistid)

   if (!Number.isInteger(jobId) || jobId < 1 || !Number.isInteger(checklistId) || checklistId < 1) {
      return response.status(404).json({ error: "Invalid jobId or checklistId for aproving checklist" })
   }
   try {
      const result = db.prepare(`
            UPDATE job_checklist
            SET completed = 'approved'
            WHERE jobId = ? AND checklistId = ? AND completed = 'pending'`
      ).run(jobId, checklistId)

      if (result.changes === 0) {
         return response.status(409).json({
            error: 'Task not found or it is not marked pending'
         })
      }
      return response.json({ message: "Task succesfully approved" })
   } catch (error) {
      return response.status(500).json({ error: "Something went wrong while aproving" })
   }
});

app.post('/api/job_checklist/:jobid/submit/:checklistid', (request, response) => {
   const jobId = Number(request.params.jobid)
   const checklistId = Number(request.params.checklistid)

   if (!Number.isInteger(jobId) || jobId < 1 || !Number.isInteger(checklistId) || checklistId < 1) {
      return response.status(404).json({ error: "Invalid jobId or checklistId for submiting checklist" })
   }
   try {
      const result = db.prepare(`
            UPDATE job_checklist
            SET completed = 'pending'
            WHERE jobId = ? AND checklistId = ? AND completed = 'not done'`
      ).run(jobId, checklistId)

      if (result.changes === 0) {
         return response.status(409).json({
            error: 'Task not found or it is not marked not done'
         })
      }
      return response.json({ message: "Task succesfully moved to pending" })
   } catch (error) {
      return response.status(500).json({ error: "Something went wrong while submiting" })
   }
});
