"use client"
import { useState, useEffect } from "react"

type Product = {
    id: string
    name: string
    price: number
}

const page = () => {
    const [ products, setProducts ] = useState<Product[]>([])
    const [ loading, setLoading ] = useState<boolean>(true)
    const [ error, setError ] = useState<string>("")

    const fetchProducts = async () => {
        try {
            const res = await fetch("/api/products")
            const data: Product[] = await res.json()
            setProducts(data)
            setError("")
        } catch (err) {
            setError("Failed to fetch products")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    if (loading) return <p>loading...</p>
    if (error) return <p>{error}</p>

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.name}: ${product.price.toFixed(2)}</p>
      ))}
    </div>
  )
}

export default page
