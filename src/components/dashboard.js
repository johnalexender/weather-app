import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './footer';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [weatherData, setWeatherData] = useState([]);   // All data from backend
  const [filteredData, setFilteredData] = useState([]); // Search results
  const [searchQuery, setSearchQuery] = useState('');

  // 🔹 Get current time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const date = now.toLocaleDateString();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setCurrentDateTime(`${date} ${time}`);
    };

    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  // 🔹 Fetch weather data from backend
  useEffect(() => {
    fetch("http://localhost:5000/weather")
      .then((res) => res.json())
      .then((data) => {
        setWeatherData(data);
        setFilteredData(data); // show all by default
      })
      .catch((err) => console.error("Error fetching weather:", err));
  }, []);

  // 🔹 Handle search
  const handleSearch = () => {
    if (searchQuery.trim() === "") {
      setFilteredData(weatherData); // if empty, show all
    } else {
      const results = weatherData.filter((city) =>
        city.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredData(results);
    }
  };

  return (
    <>
      <div>
        <header className="header">
          <h1>🌤 Weather App</h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Enter a city"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
        </header>
      </div>

      <div className="cards-container">
        {filteredData.length > 0 ? (
          filteredData.map((data, index) => (
            <div
              key={index}
              className="weather-card"
              onClick={() => navigate("/view", { state: data })}
              style={{ cursor: "pointer" }}
            >
              {/* Top Section with Background Image */}
              <div className="card-top" style={{ backgroundImage: `url('/cloud.jpg')` }}>
                <button className="close-btn">×</button>
                <div className="card-top-content">
                  <div className="left-section">
                    <h2 className="city-name">{data.city}</h2>
                    <p className="time">{currentDateTime}</p>
                    <p className="weather-desc">{data.desc}</p>
                  </div>
                </div>
                <div className="right-section">
                  <div className="temp">{data.temp}</div>
                  <p className="min-max">
                    Temp Min: {data.min}°C <br /> Temp Max: {data.max}°C
                  </p>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="card-bottom">
                <div>
                  Pressure: {data.pressure}hPa <br />
                  Humidity: {data.humidity}% <br />
                  Visibility: 8.0km
                </div>
                <div>
                  {data.wind} <br />
                </div>
                <div>
                  Sunrise: {data.sunrise} <br />
                  Sunset: {data.sunset}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>❌ No city found</p>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Dashboard;
