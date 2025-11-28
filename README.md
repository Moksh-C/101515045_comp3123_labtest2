COMP3123 – Lab Test 2: Weather App

Student Name: Moksh Chhetri
Student ID: 101515045

# Weather App – COMP3123 Lab Test

This project is a React-based Weather Application created for the COMP3123 Lab Test. The app allows users to search for any city and view real-time weather information using the OpenWeatherMap API. It displays temperature, weather conditions, humidity, pressure, wind speed, and minimum/maximum temperatures. The UI includes a custom city background and a clean card layout.

# Features

Search for any city
Fetch real-time weather data from OpenWeatherMap API
Display temperature in Celsius
Show weather condition text and weather icon
Display humidity, pressure, wind speed, min and max temperatures
Custom Toronto background image
Simple and clean UI design

# Technologies Used
React.js,JavaScript,CSS,OpenWeatherMap API

# API Information
The application uses the OpenWeatherMap Current Weather Data API:
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}
Temperature from the API is returned in Kelvin and converted to Celsius in the app:
Celsius = Kelvin - 273.15
How to Run the Project
Install all required dependencies:
npm install
Start the development server:
npm start
Open the app in your browser:
http://localhost:3000

 ## Screenshots

### App UI Preview

![home Section](./screenshot/home.png)
![search2 Section](./screenshot/search2.png)