import { Pet } from './Pet'
import Result from './Result'

function App() {
  const pets = [];
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>
      <Result pets={pets}></Result>
    </div>
  );
}

export default App
