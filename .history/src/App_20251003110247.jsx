import { useState } from "react";
import { Pet } from './Pet'

function App() {
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>
      <Pet />
      <Pet />
      <Pet />
    </div>
  )
}

export default App
