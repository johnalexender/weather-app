const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/weatherApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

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

const weatherData = [
  { city: "Colombo, LK", temp: "27°C", desc: "Few Clouds", min: 25, max: 28, pressure: 1018, humidity: 78, wind: "4.0m/s 120°", sunrise: "6:05am", sunset: "6:05pm", bg: "#3a8edb" },
  { city: "Tokyo, JP", temp: "7°C", desc: "Broken Clouds", min: -7, max: 7, pressure: 1018, humidity: 78, wind: "4.0m/s 120°", sunrise: "6:05am", sunset: "6:05pm", bg: "#8a5ddb" },
  { city: "Liverpool, GB", temp: "-2°C", desc: "Clear Sky", min: -7, max: 5, pressure: 1018, humidity: 78, wind: "4.0m/s 120°", sunrise: "6:05am", sunset: "6:05pm", bg: "#3cb371" },
  { city: "Sydney, AU", temp: "26°C", desc: "Light Rain", min: 20, max: 30, pressure: 1018, humidity: 78, wind: "4.0m/s 120°", sunrise: "6:05am", sunset: "6:05pm", bg: "#ffa500" },
  { city: "Boston, US", temp: "13°C", desc: "Mist", min: 10, max: 15, pressure: 1018, humidity: 78, wind: "4.0m/s 120°", sunrise: "6:05am", sunset: "6:05pm", bg: "#d9534f" }
];

Weather.insertMany(weatherData)
  .then(() => {
    console.log("✅ Data inserted");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
