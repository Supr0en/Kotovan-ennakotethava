import './App.css'
import { Route, Routes } from 'react-router'
import LoginPage from './pages/loginPage'
import JobsPage from './pages/jobsPage'
import ChecklistPage from './pages/checklistPage'
import JobManagmentPage from './pages/jobManagmentPage'

function App() {
   return (
      <>
         <div>
            <h1>Clean shifter app</h1>
         </div>
         <Routes>
            <Route path="/" element={<LoginPage /> } />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/job/managment/:id" element={<JobManagmentPage />} />
            <Route path="/job/checklist/:id" element={<ChecklistPage />} />
         </Routes>
      </>
   )
}

export default App
