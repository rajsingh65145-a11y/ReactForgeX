import React, { useState } from 'react'
import Navbar from './Components/Navbar'

const App = () => {

      const [Theme, setTheme] = useState('light')
  return (
    <div>
      <h1>{Theme}</h1>
      <Navbar Theme={Theme} setTheme={setTheme} />
    </div>
  )
}

export default App
