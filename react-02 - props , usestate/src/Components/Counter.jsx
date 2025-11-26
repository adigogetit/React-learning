import React, { useState } from 'react'

const Counter = () => {

  const [Count, setCount] = useState(0)

  function handelDec(){
    setCount(Count-1)
  }
  function handelInc(){
    setCount(Count+1)
  }
  return (
    <div>
        <button onClick={handelDec}>Dec</button>
        <h1>Ginti:{Count}</h1>
        <button onClick={handelInc}>Inc</button>
      
    </div>
  )
}

export default Counter
