"use client"

import { useState } from "react"

const FromExe = () => {
    const [ form, setForm ] = useState({ username: "", password: ""})

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value})
    }
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        console.log(form)
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={form.username} onChange={handleChange} />

        <input type="password" name="password" value={form.password} onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default FromExe
