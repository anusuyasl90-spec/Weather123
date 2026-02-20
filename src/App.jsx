import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "0a437c5d0e4821459793424c282573af";

 const fetchWeather = async () => {
  const cleanCity = city.trim();
  if (!cleanCity) return;

  setLoading(true);
  setError("");
  setWeather(null);

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cleanCity}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    setWeather(data);
  } catch (err) {
    setError("Invalid city name ❌");
  }

  setLoading(false);
};
  return (
    <div style={styles.container}>
      <h2>Weather App 🌤</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />

      <button onClick={fetchWeather} style={styles.button}>
        Get Weather
      </button>

      {loading && <p>Loading... ⏳</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={styles.resultBox}>
          <h3>{weather.name}</h3>
          <p>🌡 Temp: {weather.main.temp} °C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>☁ Condition: {weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginRight: "10px",
  },
  button: {
    padding: "10px 15px",
    cursor: "pointer",
  },
  resultBox: {
    marginTop: "20px",
    padding: "15px",
    display: "inline-block",
    borderRadius: "8px",
    background: "#f4f4f4",
  },
};

export default App;