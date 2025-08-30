import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPost, deletePost, likePost } from "../api/postApi";
import { getComments, createComment, deleteComment } from "../api/commentApi";
import CommentItem from "../components/CommentItem";
import "../css/PostDetail.css";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.fromPage ?? 0;

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const postData = await getPost(id);
        setPost(postData);

        const commentData = await getComments(id);
        setComments(commentData);
      } catch (err) {
        console.error(err);
        setError("게시글을 불러오지 못했습니다.");
      }
    };
    fetch();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("정말 삭제할까요?")) return;
    try {
      await deletePost(id);
      alert("삭제 완료!");
      navigate(`/free?page=${fromPage}`);
    } catch (err) {
      alert("삭제 실패");
    }
  };

  const handleCommentSubmit = async () => {
    if (!newComment.trim()) return;
    try {
      const comment = {
        content: newComment,
        author: "익명",
      };
      await createComment(id, comment);
      setNewComment("");
      const updated = await getComments(id);
      setComments(updated);
    } catch (err) {
      alert("댓글 등록 실패");
    }
  };

  const handleCommentDelete = async (commentId) => {
    if (!window.confirm("댓글을 삭제할까요?")) return;
    try {
      await deleteComment(commentId);
      const updated = await getComments(id);
      setComments(updated);
    } catch (err) {
      alert("댓글 삭제 실패");
    }
  };

  const handleLike = async () => {
    try {
      const updatedPost = await likePost(id);
      setPost(updatedPost);
    } catch (err) {
      alert("좋아요 실패");
    }
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (!post) return <p className="loading-msg">게시글을 불러오는 중입니다...</p>;

  const created = new Date(post.createdAt);
  const updated = new Date(post.updatedAt);
  const isModified = post.updatedAt && post.updatedAt !== post.createdAt;

  const displayDate = isModified ? updated : created;
  const formattedDate = displayDate.toLocaleString("ko-KR");

  return (
    <div className="post-detail-container">
      <div className="post-box">
        {/* 📌 메타 정보 먼저 보여줌 */}
        <div className="post-meta top">
          ✍ {post.author} | 📅 {formattedDate}
          {isModified && <span> (수정됨)</span>} | 👁 {post.viewCount}회 조회
        </div>

        {/* 📌 제목 */}
        <h2 className="post-title">{post.title}</h2>

        {/* 📌 본문 */}
        <p className="post-content">{post.content}</p>

        {/* ❤️ 좋아요 버튼 */}
        <div className="like-section">
          <button onClick={handleLike} className="like-btn">
            ❤️ 좋아요 {post.likes}
          </button>
        </div>
      </div>

      <div className="button-group">
        <button onClick={() => navigate(`/free/edit/${id}`)} className="edit-btn">수정</button>
        <button onClick={handleDelete} className="delete-btn">삭제</button>
        <button onClick={() => navigate(`/free?page=${fromPage}`)} className="back-btn">목록</button>
      </div>

      <hr className="divider" />

      <div className="comment-section">
        <h3>💬 댓글</h3>
        <ul className="comment-list">
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onDelete={handleCommentDelete} />
          ))}
        </ul>

        <div className="comment-input-wrapper">
          <textarea
            rows={4}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="댓글을 입력하세요"
            className="comment-input"
          />
          <button onClick={handleCommentSubmit} className="submit-comment-btn">댓글 등록</button>
        </div>
      </div>
    </div>
  );
}

export default PostDetail;
