import { useState } from "react";
const ANIMALS = ["bird", "cat", "dog", "rabbit", "reptile"];
const BREEDS = {
  bird: ["Cockatiel", "Macaw", "Budgie", "Canary"],
  cat: ["Mixed", "Persian", "Siamese", "Maine Coon", "British Shorthair"],
  dog: ["Mixed", "Labrador", "Poodle", "German Shepherd", "Golden Retriever"],
  rabbit: ["Dutch", "Lionhead", "Mini Lop", "Rex"],
  reptile: ["Bearded Dragon", "Gecko", "Python", "Turtle"],
};
const SearchParams = () => {
    const [location , setLocation] = useState("");
    const [animal , setAnimal] = useState("");
    const [breed , setBreed] = useState("");
    const [pets , setPets] = useState("");

    return (
        <div className="search-params">
            <form>
                <label htmlFor="location">
                    Location
                    <input id = "location" value = {location} placeholder="Location" onChange={(e) => setLocation (e.target.value)}/>
                </label>
                <label htmlFor="Animal">
                    Animal
                    <select name="" id ="">
                        <option value="">All Animals</option>
                        {ANIMALS.map((animal) => (<option key={animal} value={animal}>{animal}</option>))}
                    </select>
                </label>
                <label htmlFor="breed">
                    breed
                    <input id = "breed" value = {breed} placeholder="Breed" onChange={(e) => setBreed (e.target.value)}/>
                                        <select name="" id ="">
                    <option value="">All Animals</option>
                        {ANIMALS.map((animal) => (<option key={animal} value={animal}>{animal}</option>))}
                    </select>
                </label>
                <div>Current location : {location}</div>
            </form>
        </div>
    );
};
export default SearchParams;