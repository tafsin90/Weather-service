# Weather App

## What it does
This is a **Weather information App** built with **React**. It allows users to get real-time weather information for any city or coordinates. The app fetches the latest data from an external API and displays the information.

**Features:**
- Search weather by **city name** (e.g., Dhaka) or Search weather by **latitude and longitude**
- Display weather conditions, temperature, humidity, wind speed, pressure, clouds, sunrise/sunset, local time and timezone
- Shows weather icons and detailed descriptions
- Handles errors for invalid input or API issues 

## How to run it

Before running this project, make sure you have **Node.js** installed. You can download it from [here](https://nodejs.org/).

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd <repo-folder>
```
### 2. Install dependencies
```bash
npm install
```
### 3. Set up the `.env` file:
- Create a `.env` file in the root directory of the project.
- You need an API key from [OpenWeatherMap](https://openweathermap.org/).
- Add the API key to the `.env` file like this:
```bash
VITE_API_KEY=<your-openweathermap-api-key>
```
### 4. Start the development server
```bash
npm run dev
```
### Open in your browser and go to the URL shown in the terminal
- Usually:
```bash
http://localhost:5173/
```