// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="menu-bar">
      <Link to="/intro">손정익</Link>
      <Link to="/dog">랜덤강아지</Link>
      <Link to="/free">자유게시판</Link>
      <Link to="/anon-board">익명게시판</Link>
      <Link to="/mypage">마이페이지</Link>
    </nav>
  );
}

export default Navbar;
