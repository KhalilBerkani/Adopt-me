import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const Details = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);

  useEffect(() => {
    async function fetchPet() {
      const res = await fetch(`http://localhost:3001/pets/${id}`);
      const data = await res.json();
      setPet(data);
    }

    fetchPet();
  }, [id]);

  if (!pet) {
    return <h2>Chargement des détails...</h2>;
  }

  return (
    <div className="details">
      <div className="carousel">
        <div className="carousel-thumbnails">thumbnails</div>
      </div>

      <div className="pet-details">
        <h1>{pet.name}</h1>
        <h2>
          {pet.animal} - {pet.breed}
        </h2>
        <h3>
          {pet.city}, {pet.state}
        </h3>
        <p>{pet.description}</p>
        <button className="adopt-button">Adopt {pet.name}</button>
      </div>
    </div>
  );
};

export default Details;
