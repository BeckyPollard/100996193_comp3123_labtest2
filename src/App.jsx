import {useState, useEffect} from "react";
import {interval} from 'rxjs'; // https://rxjs.dev/api
import {map} from 'rxjs/operators'; // https://rxjs.dev/api/index/function/map
import WeatherDisplay from './components/WeatherDisplay';

const App = () => {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    const clockSubscription = interval(1000)
      .pipe(map(() => new Date().toLocaleTimeString()))
      .subscribe((timeString) => {
        setCurrentTime(timeString);
      });

    return () => clockSubscription.unsubscribe();
  }, []);

  const fetchWeather = async (e) => {
    e.preventDefault(); // stop form submit from reloading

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
      <p>Local Time: {currentTime}</p>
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
