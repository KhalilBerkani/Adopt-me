export const Pet = ({name,breed,location,animal,images}) => {
  const heroImage = images.lenght ? images[0] || "http://pets-images.dev-apis.com/pets/none.jpg";
  return (
    <div className="pet">
      <div className="image-container">
        <img src ={heroImage} alt={name} />
      </div>
      <h2>{name}</h2>
      <h3>
        {animal}-{breed}
      </h3>
      <p>{location}</p>
    </div>
  );
};

export default Pet;
