import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Splitting from "splitting";
import "splitting/dist/splitting.css";
import "./Welcome.css";

const Welcome = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    Splitting();
  }, []);

  return (
    <section className="wel-section">
      <div className="wel-container">
        {/* Animated Welcome Text */}
        <h1
          className="wel-heading"
          data-splitting="chars"
          data-aos="zoom-in"
        >
          Welcome
        </h1>

        {/* Logo */}
        <div className="wel-logo" data-aos="fade-up">
          <img src="./assets/images/logo.jpg" alt="Logo" />
        </div>

        {/* Subheading */}
        <p className="wel-subheading" data-aos="fade-up">
         Your Educational Guide
        </p>

        {/* Button */}
        <button className="wel-btn" data-aos="fade-up">
         <a href="/login"> Find Best Teacher For You</a>
        </button>

        {/* Social Links */}
        <div className="wel-socials" data-aos="fade-up">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <img src="./assets/images/logo-2.png" alt="" />
          </a>
          
        </div>
        {/* Website Link */}
        <a
          href="https://yourwebsite.com"
          className="wel-link"
          target="_blank"
          rel="noreferrer"
          data-aos="fade-up"
        >
          www.vedifai.com
        </a>
      </div>
    </section>
  );
};

export default Welcome;
