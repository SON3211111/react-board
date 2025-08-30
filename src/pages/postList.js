import { useEffect, useState } from "react";
import { fetchPosts } from "../api/postApi";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../css/PostList.css";

function PostList() {
  const [allPosts, setAllPosts] = useState([]); // 전체 글
  const [posts, setPosts] = useState([]);       // 현재 페이지 글
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = parseInt(searchParams.get("page")) || 0;
  const [page, setPage] = useState(pageParam);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const pageSize = 6;

  const goToPage = (newPage) => {
    setPage(newPage);
    setSearchParams({ page: newPage });
  };

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);

        // 1. 전체 글 불러오기
        const data = await fetchPosts(0, 9999); // 충분히 큰 수로 전체 요청
        const sorted = [...data.content].sort(
          (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)
        );
        setAllPosts(sorted);

        // 2. 현재 페이지에 맞는 글만 슬라이싱
        const start = page * pageSize;
        const end = start + pageSize;
        const current = sorted.slice(start, end);
        setPosts(current);

        // 3. 이전/다음 페이지 여부 설정
        setHasPrev(page > 0);
        setHasNext(end < sorted.length);

        setError(null);
      } catch (err) {
        console.error(err);
        setError("게시글을 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [page]);

  return (
    <div className="post-list-container">
      <h2 className="board-title">자유게시판</h2>
      <button className="write-btn" onClick={() => navigate("/free/new")}>
        + 글쓰기
      </button>

      {loading && <p className="loading-msg">불러오는 중...</p>}
      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && (
        <>
          {posts.length === 0 ? (
            <p className="no-posts-msg">게시글이 없습니다.</p>
          ) : (
            <div className="post-dot">
              <ul className="post-list">
                {posts.map((post) => {
                  const date = new Date(post.updatedAt || post.createdAt);
                  const formattedDate = date.toLocaleString("ko-KR", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <li
                      key={post.id}
                      className="post-item"
                      onClick={() =>
                        navigate(`/free/${post.id}`, {
                          state: { fromPage: page },
                        })
                      }
                    >
                      <span className="post-title">🐻 &nbsp;{post.title}</span>
                      <span className="post-date">{formattedDate}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="pagination">
            <button
              className="page-btn"
              onClick={() => goToPage(page - 1)}
              disabled={!hasPrev}
            >
              ◀ 이전
            </button>
            <span className="current-page">현재 페이지: {page + 1}</span>
            <button
              className="page-btn"
              onClick={() => goToPage(page + 1)}
              disabled={!hasNext}
            >
              다음 ▶
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default PostList;
