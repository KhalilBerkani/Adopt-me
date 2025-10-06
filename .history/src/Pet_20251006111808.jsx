export const Pet = ({name,breed,location,animal,images = [] , }) => {
  const heroImage = images.lenght ? images[0] : "https://placehold.co/300";
  return (
    <div className="pet">
      <div className="image-container">
        <img src ={heroImage} alt={animal} />
      </div>
      <div className="info">
      <h2>{name}</h2>
      <h3>
        {animal}-{breed}
      </h3>
      <p>{location}</p>
      </div>
    </div>
  );
};

export default Pet;
