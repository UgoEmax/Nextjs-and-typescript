import React from 'react'


type ProductCardProps = {
    name: string;
    price: number
}

const ProductCard = ({ name, price}: ProductCardProps) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>${price.toFixed(2)}</p>
    </div>
  )
}

export default ProductCard
