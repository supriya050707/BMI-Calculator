# Ex06 BMI Calculator
## Date: 9/12/2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

App.js
```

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

```

App.css

```

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #10130f;
  color: #f3f5ed;
  font-family: 'DM Sans', sans-serif;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

:root {
  --green: #c2f36b;
  --dark: #10130f;
  --panel: #1b2019;
  --muted: #939b8c;
}

/* NAVIGATION */

.navbar {
  height: 85px;
  padding: 0 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #30372b;
}

.navbar h2 {
  font-family: 'Space Grotesk', sans-serif;
  letter-spacing: -1px;
}

.navbar h2 span,
.hero h1 span,
.calculator-info h1 span,
.result-container h1 span {
  color: var(--green);
}

.navbar p,
.result-label {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 2px;
}

/* HOME PAGE */

.home-page {
  min-height: 100vh;
  overflow: hidden;
}

.hero {
  min-height: 690px;
  padding: 80px 8%;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
}

.eyebrow {
  color: var(--green);
  letter-spacing: 2px;
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 25px;
}

.hero h1,
.calculator-info h1,
.result-container h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(43px, 5.5vw, 75px);
  line-height: 1.08;
  letter-spacing: -3px;
}

.hero-desc {
  color: var(--muted);
  line-height: 1.9;
  max-width: 420px;
  margin: 28px 0;
}

.primary-btn {
  background: var(--green);
  color: #14190f;
  border: none;
  border-radius: 5px;
  padding: 17px 25px;
  font-weight: 800;
  transition: 0.3s;
}

.primary-btn:hover {
  background: #e0ff9c;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px #c2f34430;
}

.hero-stats {
  display: flex;
  gap: 55px;
  margin-top: 65px;
}

.hero-stats h3 {
  color: var(--green);
  font-size: 25px;
  font-family: 'Space Grotesk';
}

.hero-stats p {
  color: var(--muted);
  font-size: 12px;
  margin-top: 7px;
}

.hero-art {
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.health-circle {
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: var(--green);
  color: #11160e;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  box-shadow: 0 0 90px #c2f34425;
}

.health-circle span {
  font-size: 60px;
}

.health-circle h2 {
  font-family: 'Space Grotesk';
  font-size: 26px;
}

.health-circle p {
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 8px;
}

.orbit {
  position: absolute;
  border: 1px solid #46513d;
  border-radius: 50%;
}

.orbit-one {
  width: 340px;
  height: 340px;
}

.orbit-two {
  width: 420px;
  height: 420px;
  border-style: dashed;
}

.floating-tag {
  position: absolute;
  background: #242c20;
  border: 1px solid #46513d;
  color: var(--green);
  padding: 13px 17px;
  font-size: 10px;
  letter-spacing: 1px;
  z-index: 3;
}

.tag-top {
  top: 50px;
  right: 5px;
}

.tag-bottom {
  bottom: 60px;
  left: 0;
}

.home-page footer {
  display: flex;
  justify-content: space-between;
  padding: 25px 8%;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 1.5px;
  border-top: 1px solid #30372b;
}

/* CALCULATOR PAGE */

.app-page {
  min-height: 100vh;
}

.back-link {
  background: none;
  color: var(--green);
  border: 0;
  letter-spacing: 1px;
  font-size: 12px;
}

.calculator-layout {
  max-width: 1150px;
  margin: auto;
  padding: 100px 30px;
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 90px;
  align-items: center;
}

.calculator-info h1 {
  font-size: 60px;
}

.calculator-info > p:not(.eyebrow) {
  color: var(--muted);
  line-height: 1.9;
  margin-top: 25px;
  max-width: 400px;
}

.info-note {
  display: flex;
  gap: 20px;
  border-top: 1px solid #343b2e;
  padding-top: 25px;
  margin-top: 65px;
  max-width: 390px;
}

.info-note > span {
  color: var(--green);
  font-size: 28px;
}

.info-note h4 {
  font-size: 11px;
  letter-spacing: 1.5px;
}

.info-note p {
  color: var(--muted);
  line-height: 1.7;
  font-size: 12px;
  margin-top: 10px;
}

.input-card {
  background: var(--panel);
  padding: 38px;
  border: 1px solid #35402e;
  border-radius: 12px;
  box-shadow: 0 25px 70px #0005;
}

.card-heading {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  letter-spacing: 1.5px;
  color: var(--muted);
}

.live-dot {
  color: var(--green);
}

.input-card h2 {
  font-family: 'Space Grotesk';
  font-size: 29px;
  margin-top: 32px;
}

.subheading {
  color: var(--muted);
  font-size: 13px;
  margin: 10px 0 35px;
}

.input-card label {
  display: block;
  color: #e6ebdf;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 12px;
  margin-top: 25px;
}

.input-card label span {
  color: var(--muted);
}

.input-wrapper {
  height: 60px;
  border: 1px solid #414b38;
  border-radius: 6px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 14px;
}

.input-wrapper:focus-within {
  border-color: var(--green);
  box-shadow: 0 0 0 2px #c2f34415;
}

.input-wrapper > span {
  color: var(--green);
  font-size: 21px;
}

.input-wrapper input {
  background: transparent;
  border: none;
  outline: none;
  color: white;
  width: 100%;
  font-size: 17px;
}

.input-wrapper input::placeholder {
  color: #65705e;
}

.input-wrapper b {
  color: var(--green);
  font-size: 11px;
}

.full-btn {
  width: 100%;
  margin-top: 35px;
}

.privacy {
  color: var(--muted);
  text-align: center;
  font-size: 8px;
  letter-spacing: 1px;
  margin-top: 20px;
}

.error {
  color: #ff8585;
  font-size: 12px;
  margin-top: 15px;
}

/* RESULT PAGE */

.result-page {
  min-height: 100vh;
}

.result-container {
  max-width: 1000px;
  padding: 65px 25px;
  margin: auto;
}

.result-container h1 {
  font-size: 53px;
}

.result-sub {
  color: var(--muted);
  margin-top: 15px;
}

.result-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  margin-top: 45px;
}

.bmi-card,
.details-card {
  background: var(--panel);
  border: 1px solid #35402e;
  border-radius: 12px;
  padding: 35px;
}

.metric-label {
  font-size: 10px;
  letter-spacing: 1.5px;
  color: var(--muted);
}

.bmi-gauge {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  margin: 35px auto 25px;
  background: conic-gradient(
    var(--gauge-color) var(--gauge-value),
    #394333 var(--gauge-value)
  );
  display: grid;
  place-items: center;
}

.gauge-inner {
  width: 185px;
  height: 185px;
  background: #1b2019;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.gauge-inner span {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 2px;
}

.gauge-inner h2 {
  font-family: 'Space Grotesk';
  font-size: 57px;
  margin-top: 5px;
}

.gauge-inner p {
  color: var(--muted);
  font-size: 11px;
}

.category {
  text-align: center;
  font-family: 'Space Grotesk';
  font-size: 25px;
}

.result-message {
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
  margin-top: 12px;
}

.details-card {
  display: flex;
  flex-direction: column;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 23px 0;
  border-bottom: 1px solid #374032;
}

.detail-row > div {
  display: flex;
  align-items: center;
  gap: 13px;
}

.detail-row > div span {
  color: var(--green);
  font-size: 20px;
}

.detail-row p {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--muted);
}

.detail-row h2 {
  font-family: 'Space Grotesk';
  font-size: 23px;
}

.detail-row small {
  font-size: 11px;
  color: var(--muted);
}

.health-scale {
  margin-top: auto;
  padding-top: 35px;
}

.health-scale > p {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 1px;
  margin-bottom: 15px;
}

.scale-bar {
  display: flex;
  gap: 4px;
  height: 9px;
}

.scale-bar span {
  flex: 1;
  border-radius: 5px;
}

.scale-bar span:nth-child(1) {
  background: #62b9f0;
}

.scale-bar span:nth-child(2) {
  background: #b9f36a;
}

.scale-bar span:nth-child(3) {
  background: #f5bc61;
}

.scale-bar span:nth-child(4) {
  background: #f17d78;
}

.scale-labels {
  display: flex;
  justify-content: space-between;
  font-size: 8px;
  color: var(--muted);
  margin-top: 9px;
}

.result-footer {
  margin-top: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.result-footer p {
  max-width: 470px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.8;
}

/* RESPONSIVE DESIGN */

@media (max-width: 800px) {
  .hero,
  .calculator-layout,
  .result-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    padding-top: 65px;
  }

  .hero-art {
    min-height: 400px;
  }

  .calculator-layout {
    gap: 50px;
    padding-top: 65px;
  }

  .calculator-info h1 {
    font-size: 48px;
  }

  .result-container h1 {
    font-size: 40px;
  }
}

@media (max-width: 500px) {
  .navbar {
    padding: 0 6%;
    height: 70px;
  }

  .navbar p,
  .result-label {
    font-size: 8px;
  }

  .hero {
    padding: 55px 7%;
  }

  .hero h1 {
    font-size: 46px;
  }

  .hero-stats {
    gap: 25px;
  }

  .health-circle {
    width: 200px;
    height: 200px;
  }

  .orbit-one {
    width: 280px;
    height: 280px;
  }

  .orbit-two {
    width: 330px;
    height: 330px;
  }

  .input-card,
  .bmi-card,
  .details-card {
    padding: 23px;
  }

  .calculator-layout {
    padding-left: 18px;
    padding-right: 18px;
  }

  .result-footer {
    flex-direction: column;
    align-items: stretch;
  }

  .home-page footer {
    gap: 15px;
    font-size: 8px;
  }
}


```

## OUTPUT

<img width="1917" height="1038" alt="Screenshot 2026-12-09 140621" src="https://github.com/user-attachments/assets/08595ed9-fe11-4b2c-9c6d-a2b8fde51e20" />

<img width="1901" height="1028" alt="Screenshot 2026-12-09 140609" src="https://github.com/user-attachments/assets/f00fcb37-7abf-452b-90c4-c13ca47ad165" />

<img width="1911" height="1018" alt="Screenshot 2026-12-09 140554" src="https://github.com/user-attachments/assets/dfc96037-2f25-4a72-ac02-bc1645f2e621" />

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
