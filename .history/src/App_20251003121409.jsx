import { Pet } from './Pet'
import Result from './Result'

function App() {
  const pets = [];
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>
      {/* <Pet name="Luna" breed="dog - Havanese" location="oujda" />
      <Pet name="Pepper" breed="bird - Cockatiel" location="rabat" />
      <Pet name="Doink" breed="x - Mixed" location="ahfir" /> */}
      <Result pets={pets}></Result>
    </div>
  );
}

export default App
