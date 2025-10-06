import { useState } from "react";
import { Pet } from './Pet'

function App() {
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>
      <Pet name="Luna" breed="dog - Havanese" location="Seattle, WA" />
      <Pet name="Pepper" breed="bird - Cockatiel" location="Austin, TX" />
      <Pet name="Doink" breed="x - Mixed" location="Chicago, IL" />
    </div>
  );
}

export default App
