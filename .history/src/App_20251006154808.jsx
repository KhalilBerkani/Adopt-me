import { BrowserRouter, Link, Route, Router } from 'react-router-dom';
import { Pet } from './Pet'
import Result from './Result'
import SearchParams from './SearchParams';
 
function App() {
  const pets = [];
 
  return (
    <BrowserRouter>
      <div>
        <header>
          <Link to "/">
            <h1>Adopt me!</h1>
          </Link>
        </header>

        <Routes>
          <Route path="/:id" element={<SearchParams/>}/>
        </Routes>
        </div>
    </BrowserRouter>
  );
}
 
export default App
 
 