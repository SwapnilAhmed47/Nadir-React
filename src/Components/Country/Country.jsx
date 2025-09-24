import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleCount, handleVisitedFlag }) => {
  const [visited, setVisited] = useState(false);

  const handleVisited = (visited, country) => {
    if (visited) {
      setVisited(false);
    } else {
      setVisited(true);
    }
    handleCount(visited,country)

  };

  const handFlag = (flags) =>{
    handleVisitedFlag(flags)
  }

  console.log(country);
  return (
    <div className={`country ${visited && 'visited'}` }>
      <img src={country?.flags?.flags?.png} alt="" />
      <h3>Name : {country.name.common}</h3>
      <p>Population : {country.population.population}</p>
      <h4>
        Area : {country.area.area} {"--"}
        {country.area.area > 30000 ? "Big Country" : " Small Country"}
      </h4>
      <button  onClick={() =>  handleVisited(visited,country)}>
        {visited ? "Visited" : "Not Visited"}
      </button>
      <button onClick={() => handFlag(country?.flags?.flags?.png)}>Add Flags</button>
    </div>
  );
};

export default Country;
