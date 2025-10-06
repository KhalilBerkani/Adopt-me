import { Pet } from './Pet'
import { Result } from './Result'

function App() {
  const pets = [
    {
      id: 1,
      name: "Luna",
      animal: "Dog",
      breed: "Husky",
      images: [
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/1/?bust=1625245806&width=300",
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/2/?bust=1625245808&width=300",
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/3/?bust=1625245810&width=300",
      ],
      city: "Seattle",
      state: "WA",
    },
    {
      id: 2,
      name: "Pepper",
      animal: "Dog",
      breed: "Chihuahua",
      images: [
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/1/?bust=1625245806&width=300",
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/2/?bust=1625245808&width=300",
        "https://dl5zpyw5k3jeb.cloudfront.net/photos/pets/60254539/3/?bust=1625245810&width=300",
      ],
      city: "Seattle",
      state: "WA",
    },]
  return (
    <div>
      <h1>Adopt Me!</h1>
      <p>Find your perfect pet companion</p>
      <Result pets={pets}></Result>
            <SearchParams></SearchParams>
    </div>
  );
}

export default App
