import {useState, useEffect} from "react";
import ClockDisplay from './components/ClockDisplay';
import WeatherDisplay from './components/WeatherDisplay';

const App = () => {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async (e) => {
    e?.preventDefault(); // stop form submit from reloading

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      );

      if(!response.ok) {
        throw new Error("City not found or invalid API key or a third secret thing.");
      }

      const data = await response.json();
      setWeather(data);
      console.log(data);
    } catch(err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <main>
      <h1>Weather App</h1>
      <ClockDisplay />
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </form>

      {error && <p>{error}</p>}

      {weather && <WeatherDisplay weather={weather} />}
    </main>
  );
};

export default App;
