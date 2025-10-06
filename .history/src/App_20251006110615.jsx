import { Pet } from './Pet'
import Result from './Result'
import SearchParams from './SearchParams';
 
function App() {
  const pets = [];
 
  return (
    <div>
      <h1>Adopt me!</h1>
      <p>Find your perfect pet</p>
      <Result pets={pets} />
      <SearchParams></SearchParams>
      </div>
  )
}
 
export default App
 
 