// src/pages/RandomDog.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/RandomDog.css"; // CSS 연결

function RandomDog() {
  const [dogUrl, setDogUrl] = useState("");

  const fetchDog = async () => {
    try {
      const res = await axios.get("https://dog.ceo/api/breeds/image/random");
      setDogUrl(res.data.message);
    } catch (err) {
      console.error("강아지 API 오류:", err);
    }
  };

  useEffect(() => {
    fetchDog();
  }, []);

  return (
    <div className="dog-container">
      <h2 className="dog-title">🐶💤 쉬는 강아지를 눌러주세요</h2>
      {dogUrl && (
        <img
          src={dogUrl}
          alt="강아지"
          className="dog-image"
          onClick={fetchDog} // 이미지 클릭 시 새 이미지
        />
      )}
    </div>
  );
}

export default RandomDog;
