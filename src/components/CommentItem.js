function CommentItem({ comment, onDelete }) {
  return (
    <li className="comment-item">
      <div className="comment-top">
        <strong>{comment.author}</strong>
        <span className="comment-date">{comment.createdAt}</span>
      </div>

      <p className="comment-text">{comment.content}</p>

      <div className="comment-actions">
        <button onClick={() => onDelete(comment.id)} className="comment-delete-btn">
          🗑 삭제
        </button>
      </div>
    </li>
  );
}

export default CommentItem;
