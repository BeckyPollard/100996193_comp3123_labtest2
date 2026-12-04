const WeatherDisplay = ({ weather }) => {

  return (
    <div>
      <p>Temp: {Math.round(weather.main.temp)}°C</p>
    </div>
  );
};

export default WeatherDisplay;
