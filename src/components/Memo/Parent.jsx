import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const [number , setNumber] = useState(0)
    console.log("hello from parent")
  return (
    <div>
        <p>{number}</p>
        <input type="text" onChange={(event) => setNumber(event.target.value)} />
        <Child />
    </div>
  )
}

export default Parent
