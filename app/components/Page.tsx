"use client"

import { useState, useEffect } from "react"

type Post = {
    id: number,
    title: string
}

const Page = () => {
    const [ posts, setPosts] = useState<Post[]>([])
    const [ loading, setLoading ] = useState<boolean>(true)
    const [ error, setError ] = useState<string>("")

    const fetchUsers = async () => {
        try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")

        if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

        const data: Post[] = await response.json()

        setPosts(data)
        } catch (error) {
            setError("Something went wrong!")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

  return (
    <div>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  )
}

export default Page
