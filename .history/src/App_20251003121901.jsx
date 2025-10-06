import { Pet } from './Pet'
import Result from './Result'
import SearchParams from './SearchParams';
 
function App() {
  const pets = [
    {
      id: 1,
      name: "Buddy",
      animal: "Dog",
      breed: "Golden Retriever",
      images: ["https://placedog.net/400/300?id=1"],
      city: "Seattle",
      state: "WA"
    },
    {
      id: 2,
      name: "Whiskers",
      animal: "Cat",
      breed: "Siamese",
      images: ["https://placekitten.com/400/300"],
      city: "Portland",
      state: "OR"
    },
    {
      id: 3,
      name: "Coco",
      animal: "Bird",
      breed: "Parrot",
      images: ["https://loremflickr.com/400/300/parrot"],
      city: "San Francisco",
      state: "CA"
    }
  ];
 
  return (
    // <>
    <div>
      <h1>Adopt me!</h1>
      <p>Find your perfect pet</p>
      <Result pets={pets} />
      <SearchParams></SearchParams>
      </div>
    {/* </> */}
  )
}
 
export default App
 
 