import React, { useEffect, useState } from 'react';
import '../App.css';

function Weather() {

  const [city, setCity] = useState(null);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);


  const api_key = import.meta.env.VITE_API_KEY;

  // const api = async () => {
  //   let res = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=23.4578&lon=91.204&appid=421a524d45a9555b20f961629ac259ef')
  //   // console.log(res);
  //   let data = await res.json();
  //   console.log(data)
  //   // }
  //   useEffect(() => {
  //     api();
  //   }, []);

  const cityInfo = () => {
    if (!city) {
      setError("Please enter a city name. (eg:Dhaka)");
      setInfo(null);
      return;
    }
    setError(null);

    const api = async () => {
      try {
        let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`);

        if (!res.ok) {
          setError("City not found.");
          setInfo(null);
          return;
        }

        let data = await res.json();
        console.log(data);
        setInfo(data);
        setError(null);
      }
      catch (err) {
        setError(err.message);
        setInfo(null);
      }
    }
    api();
  }


  const coordInfo = () => {
    if (!lat || !lon) {
      setError("Enter both latitude & longitude.");
      setInfo(null);
      return;
    }
    setError(null);

    const api = async () => {
      try {
        let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${api_key}`)

        if (!res.ok) {
          setError("Enter correct latitude & longitude.");
          setInfo(null);
          return;
        }

        let data = await res.json();
        setInfo(data);
        setError(null);
      }
      catch (err) {
        setError(err.message);
        setInfo(null);
      }
    }
    api();
  }

  return (
    <div className="weather-wrapper">

      <div className='heading'>
        <img src='/public/weather.png'></img>
        <h1>Weather Service</h1>
      </div>


      <div>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter city name..."
            onChange={(e) => setCity(e.target.value)} />

          <button onClick={cityInfo}>Get Weather</button>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Latitude"
            onChange={(e) => setLat(e.target.value)} />
          <input
            type="text"
            placeholder="Longitude"
            onChange={(e) => setLon(e.target.value)} />
          <button onClick={coordInfo}>Get Weather</button>
        </div>
      </div>

      {/* Error msssage */}
      {error && (
        <div className="error-message">{error}</div>
      )}

      {/* cards */}
      {info && !error && (
        <div className='cards'>
          <div className="cards-container">

            <div className="card-city">
              <h1>Weather report of {info.name}, {info.sys.country}</h1>
            </div>


            <div className="card card-coord">
              <div className='flex gap-2'>
                <h3>Longitude:</h3>
                <p>{info.coord.lon}</p>
              </div>
              <div className='flex gap-2'>
                <h3>Latitude:</h3>
                <p>{info.coord.lat}</p>
              </div>
            </div>


            <div className="card card-conditions">
              <div className='flex gap-2'>
                <h3>weather condition:</h3>
                <p>{info.weather[0].main}</p>
              </div>

              <div className='flex gap-2 items-center'>
                <h3>description:</h3>
                <div className='flex items-center gap2' >
                  <p>{info.weather[0].description}</p>
                  <img src={`https://openweathermap.org/img/wn/${info.weather[0].icon}@2x.png`} />
                </div>
              </div>
            </div>


            <div className="card card-temperature">
              <div className='flex gap-2'>
                <h3>Temperature:</h3>
                <p>{info.main.temp}°C</p>
              </div>
              <div className='flex gap-2'>
                <h3>Feels like:</h3>
                <p>{info.main.feels_like}°C</p>
              </div>
              <div className='flex gap-2'>
                <h3>Minimum temperature:</h3>
                <p>{info.main.temp_min}°C</p>
              </div>
              <div className='flex gap-2'>
                <h3>Maximum temperature:</h3>
                <p>{info.main.temp_max}°C</p>
              </div>
            </div>

            <div className="card card-pressure">
              <div className='flex gap-2'>
                <h3>humidity:</h3>
                <p>{info.main.humidity}%</p>
              </div>
              <div className='flex gap-2'>
                <h3>visibility:</h3>
                <p>{info.visibility} m</p>
              </div>
              <div className='flex gap-2'>
                <h3>clouds:</h3>
                <p>{info.clouds.all}%</p>
              </div>
            </div>

            <div className="card card-wind">
              <div className='flex gap-2'>
                <h3>Wind Speed:</h3>
                <p>{info.wind.speed}m/s</p>
              </div>
              <div className='flex gap-2'>
                <h3>Wind direction (in degrees from north):</h3>
                <p>{info.wind.deg}°</p>
              </div>
              <div className='flex gap-2'>
                <h3>Wind gust speed:</h3>
                <p>{info.wind.gust}m/s</p>
              </div>
            </div>

            <div className="card card-sea">
              <div className='flex gap-2'>
                <h3>Pressure:</h3>
                <p>{info.main.pressure} hPa</p>
              </div>
              <div className='flex gap-2'>
                <h3>Sea level:</h3>
                <p>{info.main.sea_level} hPa</p>
              </div>
              <div className='flex gap-2'>
                <h3>Ground level:</h3>
                <p>{info.main.grnd_level} hPa</p>
              </div>
            </div>

            <div className="card card-sun">
              <div className='flex gap-2'>
                <h3>sunrise:</h3>
                <p>{new Date(info.sys.sunrise * 1000).toLocaleTimeString()}</p>
              </div>
              <div className='flex gap-2'>
                <h3>sunset:</h3>
                <p>{new Date(info.sys.sunset * 1000).toLocaleTimeString()}</p>
              </div>
            </div>


            <div className="card card-time">
              <div className='flex gap-2'>
                <h3>local time:</h3>
                <p>{new Date(info.dt * 1000).toLocaleTimeString()}</p>
              </div>
              <div className='flex gap-2'>
                <h3>local date:</h3>
                <p>{new Date(info.dt * 1000).toDateString()}</p>
              </div>
              <div className='flex gap-2'>
                <h3>timezone:</h3>
                <p>{info.timezone / 3600} hours from UTC</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
