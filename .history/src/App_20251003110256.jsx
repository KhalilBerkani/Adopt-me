import { useState } from "react";
import { Pet } from './Pet'

function App() {
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>

      {/* On passe les props attendues */}
      <Pet name="Luna" breed="Havanese" location="Seattle, WA" />
      <Pet name="Pepper" breed="Cockatiel" location="Austin, TX" />
      <Pet name="Doink" breed="Mixed" location="Chicago, IL" />
    </div>
  );
}

export default App
