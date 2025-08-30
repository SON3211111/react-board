import api from "./axios"; // axios 인스턴스 사용

export const getComments = (postId) => api.get(`/posts/${postId}/comments`).then(res => res.data);
export const createComment = (postId, comment) => api.post(`/posts/${postId}/comments`, comment).then(res => res.data);
export const deleteComment = (commentId) => api.delete(`/comments/${commentId}`).then(res => res.data);
