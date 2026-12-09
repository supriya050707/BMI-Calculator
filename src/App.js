
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";
import "./App.css";

// HOME PAGE
function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>✳ VITALITY<span>.</span></h2>
        <p>YOUR HEALTH. YOUR CONTROL.</p>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">✦ PERSONAL HEALTH ANALYTICS</p>

          <h1>
            Know your body.
            <br />
            <span>Own your health.</span>
          </h1>

          <p className="hero-desc">
            Your health journey starts with one simple
            number. Discover your Body Mass Index
            and understand your body better.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/bmi")}
          >
            Calculate My BMI ↗
          </button>

          <div className="hero-stats">
            <div>
              <h3>01</h3>
              <p>Enter details</p>
            </div>
            <div>
              <h3>02</h3>
              <p>Analyze BMI</p>
            </div>
            <div>
              <h3>03</h3>
              <p>Know results</p>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="health-circle">
            <span>✳</span>
            <h2>HEALTH</h2>
            <p>IS AN INVESTMENT</p>
          </div>
          <div className="floating-tag tag-top">
            ✦ BODY ANALYSIS
          </div>
          <div className="floating-tag tag-bottom">
            + WELLNESS BEGINS HERE
          </div>
        </div>
      </section>

      <footer>
        <span>VITALITY © 2026</span>
        <span>MEASURE • UNDERSTAND • IMPROVE</span>
      </footer>
    </div>
  );
}

// BMI CALCULATOR PAGE
function Calculator() {
  const navigate = useNavigate();
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  function calculateBMI(e) {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || !Number.isFinite(h) ||
        !Number.isFinite(w) || h <= 0 || w <= 0) {
      setError("Please enter valid positive numbers.");
      return;
    }

    if (h < 50 || h > 250 || w < 10 || w > 500) {
      setError("Please enter a realistic height and weight.");
      return;
    }

    navigate("/result", {
      state: { height: h, weight: w }
    });
  }

  return (
    <div className="app-page">
      <nav className="navbar">
        <h2>✳ VITALITY<span>.</span></h2>
        <button className="back-link" onClick={() => navigate("/")}>
          ← HOME
        </button>
      </nav>

      <section className="calculator-layout">
        <div className="calculator-info">
          <p className="eyebrow">YOUR PERSONAL HEALTH CHECK</p>
          <h1>Let's get to <span>know you.</span></h1>
          <p>
            Enter your body measurements.
            We'll turn your numbers into meaningful
            health insights.
          </p>

          <div className="info-note">
            <span>✳</span>
            <div>
              <h4>WHY BMI MATTERS</h4>
              <p>
                BMI is a screening measurement that
                helps understand weight in relation
                to height.
              </p>
            </div>
          </div>
        </div>

        <form className="input-card" onSubmit={calculateBMI}>
          <div className="card-heading">
            <span>01 / MEASUREMENTS</span>
            <span className="live-dot">● LIVE INPUT</span>
          </div>

          <h2>Your body metrics</h2>
          <p className="subheading">
            Fill in the details below.
          </p>

          <label>HEIGHT <span>(CENTIMETRES)</span></label>
          <div className="input-wrapper">
            <span>↕</span>
            <input
              type="number"
              placeholder="e.g. 170"
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                setError("");
              }}
              min="50"
              max="250"
              step="any"
            />
            <b>CM</b>
          </div>

          <label>WEIGHT <span>(KILOGRAMS)</span></label>
          <div className="input-wrapper">
            <span>◈</span>
            <input
              type="number"
              placeholder="e.g. 65"
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                setError("");
              }}
              min="10"
              max="500"
              step="any"
            />
            <b>KG</b>
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="primary-btn full-btn">
            Analyze My Body ↗
          </button>

          <p className="privacy">
            ◈ YOUR DETAILS ARE USED ONLY FOR THIS CALCULATION
          </p>
        </form>
      </section>
    </div>
  );
}

// RESULT PAGE
function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state;

  if (!data) {
    return (
      <div className="result-page">
        <h2>No measurements found.</h2>
        <button className="primary-btn"
          onClick={() => navigate("/bmi")}>
          Enter Measurements
        </button>
      </div>
    );
  }

  const heightInMetres = data.height / 100;
  const bmi = data.weight / (heightInMetres * heightInMetres);
  const value = bmi.toFixed(1);

  let category = "";
  let message = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    message = "Your BMI is below the standard healthy range.";
    color = "#62B9F0";
  } else if (bmi < 25) {
    category = "Normal";
    message = "Your BMI falls within the standard healthy range.";
    color = "#B9F36A";
  } else if (bmi < 30) {
    category = "Overweight";
    message = "Your BMI is above the standard healthy range.";
    color = "#F5BC61";
  } else {
    category = "Obese";
    message = "Your BMI is in the obesity range.";
    color = "#F17D78";
  }

  const gaugeValue = Math.min(bmi, 40) / 40 * 100;

  return (
    <div className="result-page">
      <nav className="navbar">
        <h2>✳ VITALITY<span>.</span></h2>
        <span className="result-label">YOUR HEALTH REPORT</span>
      </nav>

      <section className="result-container">
        <p className="eyebrow">✦ ANALYSIS COMPLETE</p>
        <h1>Your health snapshot<span>.</span></h1>
        <p className="result-sub">
          Here's what your measurements tell us.
        </p>

        <div className="result-grid">
          <div className="bmi-card">
            <p className="metric-label">YOUR BODY MASS INDEX</p>

            <div
              className="bmi-gauge"
              style={{
                "--gauge-color": color,
                "--gauge-value": `${gaugeValue}%`
              }}
            >
              <div className="gauge-inner">
                <span>BMI SCORE</span>
                <h2>{value}</h2>
                <p>kg/m²</p>
              </div>
            </div>

            <h2 className="category" style={{ color }}>
              {category}
            </h2>
            <p className="result-message">{message}</p>
          </div>

          <div className="details-card">
            <p className="metric-label">YOUR MEASUREMENTS</p>

            <div className="detail-row">
              <div>
                <span>↕</span>
                <p>HEIGHT</p>
              </div>
              <h2>{data.height} <small>cm</small></h2>
            </div>

            <div className="detail-row">
              <div>
                <span>◈</span>
                <p>WEIGHT</p>
              </div>
              <h2>{data.weight} <small>kg</small></h2>
            </div>

            <div className="detail-row">
              <div>
                <span>◉</span>
                <p>HEIGHT IN METRES</p>
              </div>
              <h2>{heightInMetres.toFixed(2)} <small>m</small></h2>
            </div>

            <div className="health-scale">
              <p>UNDERSTANDING YOUR BMI</p>
              <div className="scale-bar">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="scale-labels">
                <span>Low</span>
                <span>Normal</span>
                <span>High</span>
                <span>Very high</span>
              </div>
            </div>
          </div>
        </div>

        <div className="result-footer">
          <p>
            BMI is a screening tool, not a diagnosis.
            It does not directly measure body fat or
            overall health.
          </p>

          <button className="primary-btn"
            onClick={() => navigate("/bmi")}>
            ↻ Calculate Again
          </button>
        </div>
      </section>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<Calculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
