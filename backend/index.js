const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Connect to MongoDB (local or Atlas)
mongoose.connect("mongodb://127.0.0.1:27017/weatherApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// 🔹 Define schema & model
const Weather = mongoose.model("Weather", new mongoose.Schema({
  city: String,
  temp: String,
  desc: String,
  min: Number,
  max: Number,
  pressure: Number,
  humidity: Number,
  wind: String,
  sunrise: String,
  sunset: String,
  bg: String,
}));

// 🔹 API route - get all weather data
app.get("/weather", async (req, res) => {
  const data = await Weather.find();
  res.json(data);
});

// 🔹 API route - add a city weather
app.post("/weather", async (req, res) => {
  const newCity = new Weather(req.body);
  await newCity.save();
  res.json(newCity);
});

// Start server
app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
