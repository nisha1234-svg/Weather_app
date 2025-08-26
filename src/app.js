import React from 'react'
import context from './context/context'

function app() {
  return (
    <context.provider> 
      <context/>
      </context.provider>
   
  )
}

export default app