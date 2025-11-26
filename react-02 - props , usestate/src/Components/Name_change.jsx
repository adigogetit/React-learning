import React, { useState } from 'react'

const Name_change = ({naam}) => {

    let [first, setfirst] = useState(naam)

    function handleNaam(){
        setfirst("Aditya");
    }
    
  return (
    <div>
      <h1>Naam:{first}</h1>
      <button onClick={handleNaam}>Name change kar dunga</button>
    </div>
  )
}

export default Name_change
