import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Filter = () => {
    const[count,setCount]=useState(0)
    useEffect(() =>{
       console.log("hello")
    },[count])
  return (
    <>
    {count}
    <button onClick={()=>setCount(count+1)}>count</button>
    </>
  )
}

export default Filter