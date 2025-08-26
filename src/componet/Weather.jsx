
import React, { useState } from 'react';

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_key = "ee856e0755bc5528110d64f35f8bfbbe";

  const fetchData = async () => {
    if (!city) {
      setError("Please enter a city name.");
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather({
        city: data.name,
        temperature: data.main.temp,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        weather: data.weather[0].description
      });

    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  const styles = {
    container: {
      maxWidth: '400px',
      margin: '40px auto',
      padding: '30px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Segoe UI, sans-serif',
      textAlign: 'center',
    },
    heading: {
      marginBottom: '20px',
      color: '#333',
    },
    input: {
      padding: '10px',
      width: '80%',
      fontSize: '16px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      marginBottom: '10px',
    },
    button: {
      padding: '10px 20px',
      backgroundColor: '#007BFF',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      marginTop: '10px',
    },
    error: {
      color: 'red',
      marginTop: '10px',
    },
    weatherBox: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      border: '1px solid #e0e0e0',
    },
    weatherTitle: {
      marginBottom: '10px',
      color: '#007BFF',
    },
    weatherDetail: {
      margin: '5px 0',
      fontSize: '16px',
      color: '#555',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🌤 Weather App</h2>
      <input
        type='text'
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        style={styles.input}
      />
      <br />
      <button onClick={fetchData} style={styles.button}>Get Weather</button>

      {error && <p style={styles.error}>{error}</p>}

      {weather && (
        <div style={styles.weatherBox}>
          <h3 style={styles.weatherTitle}>Weather Details:</h3>
          <p style={styles.weatherDetail}>🌆 City: {weather.city}</p>
          <p style={styles.weatherDetail}>🌡 Temperature: {weather.temperature} °C</p>
          <p style={styles.weatherDetail}>🌦 Weather: {weather.weather}</p>
          <p style={styles.weatherDetail}>💧 Humidity: {weather.humidity}%</p>
          <p style={styles.weatherDetail}>💨 Wind Speed: {weather.windSpeed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
