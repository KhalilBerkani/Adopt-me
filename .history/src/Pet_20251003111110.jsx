export const Pet = ({name,breed,location,images}) => {
  return (
    <div className="pet">
      <h2>{name}</h2>
      <h3>{breed}</h3>
      <p>{location}</p>
    </div>
  );
};

export default Pet;
