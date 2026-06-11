'use client'

import { useState, useEffect, useRef } from 'react'
import UserCard from './components/UserCard';
import Card from './components/Card';
import ProductCard from './components/ProductCard';

type User = {
  id: number;
  name: string;
  email: string
}

const page = () => {
  const [count, setCount] = useState<number>(0);
  const [ form, setForm ] = useState({name: "", email: ""})
  const [users, setUsers] = useState<User[]>([])
  const [ loading, setLoading] = useState<boolean>(true)
  const [ error, setError ] = useState<string>("")
  const inputRef = useRef<HTMLInputElement>(null)

  
    const fetchUsers = async () => {
       try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      const data: User[] = await response.json();
  
        setUsers(data)
        setLoading(false)
      } catch (error) {
        setError("Something went wrong")
        setLoading(false)
      }
      
    };

    useEffect(() => {
    fetchUsers();
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(form)
  }

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  useEffect(() => {
    console.log("Count changed:", count)
  }, [count])

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>

      <UserCard name='Ugo' age={29} />
      <Card>
        <h1>Card Title</h1>
        <p>This is a card component.</p>
      </Card>

      <ProductCard name='Product Name' price={19.99} />
      
      <input type='text' ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>

      <form onSubmit={handleSubmit}>
        <input type="text" value={form.name} onChange={handleChange} name="name" />

        <input type="text" value={form.email} onChange={handleChange} name="email" />

        <button type='submit'>Submit</button>
      </form>

      {loading ? <p>Loading...</p> : null}
      {error && <p>{error}</p>}
      {users.map((user) => (
        <p key={user.id}>{user.name} - {user.email}</p>
      ))}
    </div>
  )
}

export default page
