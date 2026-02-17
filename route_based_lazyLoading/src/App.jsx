import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

// Function to simulate loading delay
const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ------------------- Lazy Components -------------------

const Home = lazy(() =>
  delay(1000).then(() => ({
    default: function Home() {
      return (
        <div className="page">
          <h2>🏠 Home Page</h2>
          <p>Welcome to our React Single Page Application.</p>
          <p>
            This project demonstrates Route-Based Lazy Loading using
            React Router and Suspense.
          </p>
          <p>
            Components are loaded only when the user navigates to them.
          </p>
        </div>
      );
    },
  }))
);

const About = lazy(() =>
  delay(2000).then(() => ({
    default: function About() {
      return (
        <div className="page">
          <h2>ℹ️ About Page</h2>
          <p>
            This page explains how lazy loading improves application performance.
          </p>
          <p>
            Instead of loading all components at once, React loads them
            dynamically when required.
          </p>
          <p>
            This reduces initial bundle size and improves user experience.
          </p>
        </div>
      );
    },
  }))
);

const Contact = lazy(() =>
  delay(3000).then(() => ({
    default: function Contact() {
      return (
        <div className="page">
          <h2>📞 Contact Page</h2>
          <p>If you have any queries regarding this project:</p>
          <p>Email: priyanshu@example.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: Chandigarh University</p>
        </div>
      );
    },
  }))
);

// ------------------- Main App -------------------

function App() {
  return (
    <Router>
      <div className="container">
        <h1>🚀 Route-Based Lazy Loading in React</h1>

        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Suspense fallback={<div className="loading">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
