'use client'

import { useState, useEffect, useRef } from "react"

const Pages = () => {
    const [name, setName] = useState<string>("")

    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        inputRef.current?.focus()
    }, [])
  return (
    <div>
      <input type="text" ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} />

      <p>Hello, {name}</p>
    </div>
  )
}

export default Pages
