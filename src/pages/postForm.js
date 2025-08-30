import { useState, useEffect } from "react";
import { createPost, updatePost, getPost } from "../api/postApi";
import { useNavigate, useParams } from "react-router-dom";
import '../css/PostForm.css';

function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      getPost(id)
        .then((data) => {
          setTitle(data.title);
          setContent(data.content);
        })
        .catch((err) => {
          alert("게시글 불러오기 실패");
          navigate("/free");
        });
    }
  }, [id, navigate]);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력해주세요.");
      return;
    }

    const data = { title, content };
    setLoading(true);

    try {
      if (id) {
        await updatePost(id, data);
        alert("수정 완료!");
        navigate(`/free/${id}`);
      } else {
        const newPost = await createPost(data);
        alert("등록 완료!");
        navigate(`/free/${newPost.id}`);
      }
    } catch (err) {
      alert("저장 중 오류 발생");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="postform-container">
      <h2 className="postform-title">{id ? " 글 수정" : " 글 작성"}</h2>

      <label className="postform-label">제목</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목을 입력하세요"
        className="postform-input"
      />

      <label className="postform-label">내용</label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="내용을 입력하세요"
        rows={10}
        className="postform-textarea"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="postform-button"
      >
        {loading ? "처리 중..." : id ? "수정하기" : "등록하기"}
      </button>
    </div>
  );
}

export default PostForm;
