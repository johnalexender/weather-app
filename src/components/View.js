// View.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./View.css";
import Footer from "./footer";

const View = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <p>No weather data found.</p>;
  }

  const data = state;

  return (
    <>
    <div className="view-page-container">
      <div><h1>🌤 Weather App</h1></div>
      <div className="view-card">
        {/* Header */}
        <div className="view-header">
          <button onClick={() => navigate(-1)} className="view-back-btn">← Back</button>
          <h3 className="view-title">Weather Details</h3>
        </div>

        {/* Main Section */}
        <div className="view-main">
          <h2 className="view-location">{data.city}</h2>
          <p className="view-description">{data.desc}</p>
          <h1 className="view-temperature">{data.temp}</h1>
          <p className="view-temp-range">Temp Min: {data.min}°C</p>
          <p className="view-temp-range">Temp Max: {data.max}°C</p>
        </div>

        {/* Footer Info Section */}
        <div className="view-info-section">
          <div className="view-info-block">
            <p>Pressure: {data.pressure}hPa</p>
            <p>Humidity: {data.humidity}%</p>
            <p>Visibility: 8.0km</p>
          </div>
          <div className="view-info-block">
            <p>{data.wind}</p>
          </div>
          <div className="view-info-block">
            <p>Sunrise: {data.sunrise}</p>
            <p>Sunset: {data.sunset}</p>
          </div>
        </div>
      </div>

      
    </div>{/* Global Footer */}
      <Footer /></>
  );
};

export default View;