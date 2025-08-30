// src/components/Header.js
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Header.css";

function Header() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    navigate(`/search?keyword=${encodeURIComponent(keyword)}`);
  };

  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 */}
        <Link to="/" className="logo-link">
          <div className="logo">
            <span className="brace">{`{ }`}</span>
            <span className="title">code.camp</span>
          </div>
        </Link>

        {/* 검색창 */}
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              placeholder="검색어를 입력하세요"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit" className="search-btn">🔍</button>
          </div>
        </form>

        {/* 로그인 / 회원가입 */}
        <div className="auth-buttons">
          <button className="btn login">로그인</button>
          <button className="btn signup">회원가입</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
