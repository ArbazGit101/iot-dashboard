import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [temp, setTemp] = useState(25);
  const [humidity, setHumidity] = useState(60);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTemp = (Math.random() * 10 + 20).toFixed(1);
      const newHum = (Math.random() * 30 + 50).toFixed(1);
      setTemp(newTemp);
      setHumidity(newHum);
      setHistory(prev => [...prev.slice(-9), { temp: newTemp, time: new Date().toLocaleTimeString() }]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <div className="dashboard">
        <h1>Arbaz's IoT Sensor Dashboard</h1>
        <p>Day 3/60 • ECE + Full-Stack + IoT</p>
        
        <div className="sensors">
          <div className="card">
            <h3>Temperature</h3>
            <p className="value">{temp}°C</p>
          </div>
          <div className="card">
            <h3>Humidity</h3>
            <p className="value">{humidity}%</p>
          </div>
        </div>

        <div className="history">
          <h3>Last 10 Readings</h3>
          {history.map((h, i) => (
            <p key={i}>{h.time} → {h.temp}°C</p>
          ))}
        </div>

        <p>
          <a href="https://my-portfolio-oweq.vercel.app" target="_blank" rel="noreferrer">
            My Portfolio
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;