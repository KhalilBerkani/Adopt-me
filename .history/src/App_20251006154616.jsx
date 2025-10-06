import { BrowserRouter, Route, Router } from 'react-router-dom';
import { Pet } from './Pet'
import Result from './Result'
import SearchParams from './SearchParams';
 
function App() {
  const pets = [];
 
  return (
    <BrowserRouter>
      <div>
        <header>
          <h1>Adopt me!</h1>
          <p>Find your perfect pet</p>
        </header>

        <Routes>
          <Route path="/details/:id" element={<Details/>}/>
        </Routes>
        <main>
          <SearchParams/>
        </main>
        </div>
      </BrowserRouter>
  )
}
 
export default App
 
 