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
  const [availableOnly, setAvailableOnly] = useState(false);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔁 Charger les données une seule fois
  useEffect(() => {
    async function fetchPets() {
      try {
        const res = await fetch("http://localhost:3000/pets");
        const data = await res.json();
        setPets(data.pets || []);
      } catch (error) {
        console.error("Erreur lors du chargement des animaux :", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPets();
  }, []); // ⬅️ tableau vide = exécution une seule fois

  async function loadPets() {
    const res = await fetch("http://localhost:3000/pets");
    const data = await res.json();
    setPets(data.pets || []);
  }

  if (loading) {
    return <h2>Chargement des animaux...</h2>;
  }

  return (
    <div className="search-params">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log({ location, animal, breed, availableOnly });
          loadPets();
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
            disabled={!animal}
          >
            <option value="">All Breeds</option>
            {(BREEDS[animal] || []).map((breed) => (
              <option key={breed} value={breed}>
                {breed}
              </option>
            ))}
          </select>
        </label>

        <label className="checkbox-label" htmlFor="availableOnly">
          <input
            type="checkbox"
            id="availableOnly"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
          />
          Available Only
        </label>

        <button type="submit">Search</button>
      </form>

      <Result pets={pets} />
    </div>
  );
};

export default SearchParams;
