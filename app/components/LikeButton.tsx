"use client"

import { useState } from "react"

const LikeButton = () => {
    const [ count, setCount ] = useState<number>(0)

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Likes: {count}
      </button>
    </div>
  )
}

export default LikeButton
