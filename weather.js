import readline from "readline/promises";

const API_KEY = "9e4d532a8faed9878ada5a4c42494155";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const getWeather = async (city) => {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City is not Found");
    }
    const weatherData = await response.json();

    // console.log(weatherData);

    console.log("\nWeather Info: ");
    console.log(`City: ${weatherData.name}`);
    console.log(`Temperature: ${weatherData.main.temp}C`);
    console.log(`Description: ${weatherData.weather[0].description}`);
    console.log(`Humidity: ${weatherData.main.humidity}%`);
    console.log(`Wind Speed; ${weatherData.wind.speed} m/s\n`);
  } catch (error) {
    console.log(error);
  }
};

const city = await rl.question("Enter the city name to get its weather: ");
await getWeather(city);
rl.close();
