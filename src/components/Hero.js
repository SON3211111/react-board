import React from "react";
import "../css/Hero.css";

function Hero() {
  return (
    <div className="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">{'{ }'} code.camp</h1>
        <p className="hero-subtitle">개발자의 꿈을 실현하는 공간</p>
      </div>
    </div>
  );
}

export default Hero;
