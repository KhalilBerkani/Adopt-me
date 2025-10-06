import { useState } from "react";

export const Pet = ({name,breed,location}) => {
  return (
    <div className="pet">
      <h1>{name}</h1>
      <h2>{breed}</h2>
      <p>{location}</p>
    </div>
  );
};

export default Pet;
