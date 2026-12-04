const WeatherDisplay = ({ weather }) => {
  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <div id='report'>
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <p>Temperature: {Math.round(weather.main.temp)}°C</p>
      <p>Feels like: {weather.main.feels_like}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>
    </div>
  );
};

export default WeatherDisplay;
