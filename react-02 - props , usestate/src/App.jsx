import React from 'react'
import Props from './Components/Props'
import Name_change from './Components/Name_change'

const App = () => {
  return (
    <div>
      <h1>Hello kem cho</h1>

      {/* <Props age={20} naam="adi" isPresent={false}/> */}
      <Name_change naam="dev babu"/>
      
    </div>
  )
}

export default App
