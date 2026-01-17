import React from "react";
import { useNavigate } from "react-router-dom";
import "./select.css";

const Select = () => {
  const navigate = useNavigate();

  return (
    <section className="sel-section">
      {/* Logo */}
      <div className="sel-logo">
        <img src="./assets/images/logo.jpg" alt="Logo" />
      </div>
<div className="edu-guide">
  <p className="edu-guide-text">Your Educational Guide</p>
</div>

      {/* Continue Button */}
      <button className="sel-btn-continue" onClick={() => alert("Continue clicked")}>
        Continue as
      </button>

      {/* User Type Buttons */}
      <div className="sel-user-types">
        <button className="sel-btn-type" onClick={() => navigate("/teacher-login")}>
          Teacher
        </button>
        <button className="sel-btn-type" onClick={() => navigate("/student-Log")}>
          Student
        </button>
        <button className="sel-btn-type" onClick={() => navigate("/parent-profile")}>
          Parent
        </button>
      </div>

      {/* Bottom Image */}
      <div className="sel-bottom-img">
        <img src="./assets/images/logo-2.png" alt="Bottom Logo" />
      </div>

      {/* Website Link */}
    <p className="sel-website-link">
  <a 
    href="https://vadifai.com" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    Vadifai.com
  </a>
</p>

    </section>
  );
};

export default Select;
