import { useEffect, useState } from "react";
import Result from "./Result";

const ANIMALS = ["bird", "cat", "dog", "rabbit", "reptile"];

const BREEDS = {
  bird: ["Cockatiel", "Macaw", "Budgie", "Canary"],
  cat: ["Mixed", "Persian", "Siamese", "Maine Coon", "British Shorthair"],
  dog: ["Mixed", "Labrador", "Poodle", "German Shepherd", "Golden Retriever"],
  rabbit: ["Dutch", "Lionhead", "Mini Lop", "Rex"],
  reptile: ["Bearded Dragon", "Gecko", "Python", "Turtle"],
};

const SearchParams = () => {
  const [location, setLocation] = useState("");
  const [animal, setAnimal] = useState("");
  const [breed, setBreed] = useState("");
  const [avaibleOnly, setAvaibleOnly] = useState(false);
  const [pets, setPets] = useState([]);

  useEffect (() => {
    (async () => {
        const res = await fetch("http://localhost:3000/pets");
        const data = await res.json();
        setLoading(false);
        setPets(data.pets);
    })();
  });
async function LoadPets() {
        const res = await fetch("http://localhost:3000/pets");
        const data = await res.json();
}
  return (
    <div className="search-params">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log({ location, animal, breed , avaibleOnly });
        }}
      >
        <label htmlFor="location">
          Location
          <input
            id="location"
            value={location}
            placeholder="Location"
            onChange={(e) => setLocation(e.target.value)}
          />
        </label>

        <label htmlFor="animal">
          Animal
          <select
            id="animal"
            value={animal}
            onChange={(e) => {
              setAnimal(e.target.value);
              setBreed("");
            }}
          >
            <option value="">All Animals</option>
            {ANIMALS.map((animal) => (
              <option key={animal} value={animal}>
                {animal}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="breed">
          Breed
          <select
            id="breed"
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            disabled={!animal}>

            <option value="">All Breeds</option>
            {(BREEDS[animal] || []).map((breed) => (
              <option key={breed} value={breed}>
                {breed}
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox-label" htmlFor="avaibleOnly">
            
            <input type ="checkbox" id ="avaibleOnly" checked ="(avaibleOnly)" onChange={(e) => setAvaibleOnly(e.target.checked)}></input>
            Avaible 
        </label>
        <button type ="submit">search</button>
      </form>
      <Result pets = {pets}></Result>
    </div>
  );
};

export default SearchParams;
