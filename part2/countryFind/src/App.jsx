import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [value, setValue] = useState(null);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    console.log("fetching countries data...");
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => setCountries(response.data));
  }, []);

  useEffect(() => {
    const api_key = import.meta.env.VITE_WEATHER_API_KEY;
    console.log("API key loaded:", Boolean(api_key));
    if (selectedCountry) {
      console.log("fetching weather data...");
      console.log(selectedCountry.capital[0]);
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${selectedCountry.capital[0]}&appid=${api_key}&units=metric`,
        )
        .then((response) => {
          console.log(response.data);
        });
    }
  }, [selectedCountry]);

  const handleChange = (event) => {
    setValue(event.target.value.toLowerCase());
    setSelectedCountry(null);
  };

  const matchedCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(value),
  );

  const handleShow = (name) => {
    const country = matchedCountries.find(
      (country) => country.name.common === name,
    );

    setSelectedCountry(country);
  };

  const countryToDisplay =
    selectedCountry ||
    (matchedCountries.length === 1 ? matchedCountries[0] : null);

  let output;

  if (!value) {
    output = <p>search country</p>;
  } else if (matchedCountries.length > 10) {
    output = <p>Too many matches, specify another filter</p>;
  } else if (matchedCountries.length === 0) {
    output = <p>No matching countries found</p>;
  } else if (countryToDisplay) {
    output = (
      <div>
        <h2>{countryToDisplay.name.common}</h2>
        <p>Capital: {countryToDisplay.capital}</p>
        <p>Area: {countryToDisplay.area}</p>
        <h3>Languages</h3>
        <ul>
          {Object.values(countryToDisplay.languages || {}).map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
        <img
          src={countryToDisplay.flags.png}
          alt={countryToDisplay.flags.alt}
        />
      </div>
    );
  } else {
    output = matchedCountries.map((country) => (
      <p key={country.name.common}>
        {country.name.common}{" "}
        <button onClick={() => handleShow(country.name.common)}>Show</button>
      </p>
    ));
  }

  return (
    <>
      <div>
        Find countries <input onChange={handleChange} />
      </div>
      <div>{output}</div>
    </>
  );
};

export default App;
