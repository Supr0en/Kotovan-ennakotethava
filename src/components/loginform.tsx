import React, { useState } from 'react'
import '../App.css'
import { useNavigate } from 'react-router'
import { onSubmitEvent } from '../helpers/api.ts';

export default function LoginForm() {
   const navigate = useNavigate()
   const [employeeId, setEmployeeId] = useState<string | undefined>();
   const [password, setPassword] = useState<string | undefined>();

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const result = await onSubmitEvent(Number(employeeId), password);
      if (result) {
         //localStorage.setItem("minidemoObject", JSON.stringify(result))
         navigate('/jobs')
      }
   }
   return (
      <div>
         <form id="login-form" onSubmit={handleSubmit}>
            <h3>Login form</h3>
            <label htmlFor='id-field'>EmployeeId</label>
            <input id="id-field" type="text" placeholder="1" value={employeeId} onChange={event => setEmployeeId(event.target.value)} />
            <label htmlFor='password-field'>Password</label>
            <input id="password-field" type="text" placeholder="p@ssw0rd" value={password} onChange={event => setPassword(event.target.value)} />
            <button type='submit'>Login</button>
         </form>
      </div>
   )

}
