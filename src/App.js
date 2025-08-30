import './App.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from 'axios';
import PostList from './pages/postList';
import PostDetail from "./pages/postDetail";
import PostForm from "./pages/postForm";
import Header from "./components/Header";
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import RandomDog from './pages/RandomDog';

function App() {
  const [msg, setMsg] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    axios.get("http://172.18.8.158:8080/api/hello")
      .then(res => {
        setMsg(res.data);
        setError(false);
      })
      .catch(err => {
        console.error("API 호출 오류:", err);
        setMsg("🔴 백엔드 연결 실패");
        setError(true);
      });
  }, []);

  return (
    <div>
      <div style={{
        position: "fixed",
        top: "16px",
        right: "16px",
        backgroundColor: "#f9f9f9",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "8px 12px",
        fontSize: "14px",
        color: error ? "red" : "green",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        zIndex: 9999
      }}>
        <strong>서버 상태:</strong> {msg}
        <h2>✅ 백엔드 연동 테스트</h2>
        <p style={{ fontSize: "1.2rem", color: error ? "red" : "green" }}>
          {msg}
        </p>
      </div>

      <BrowserRouter>
        <Header />
        <Hero />
        <Navbar />

        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/free" element={<PostList />} />
          <Route path="/free/new" element={<PostForm />} />
          <Route path="/free/:id" element={<PostDetail />} />
          <Route path="/free/edit/:id" element={<PostForm />} />
          <Route path="/intro" element={<div>손정익</div>} />
          <Route path="/dog" element={<RandomDog />} />
          <Route path="/anon-board" element={<div>익명게시판</div>} />
          <Route path="/mypage" element={<div>마이페이지</div>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
