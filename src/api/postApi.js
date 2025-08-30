import api from "./axios";

// 게시글 목록 (페이징)
export const fetchPosts = async (page = 0, size = 6) => {
  try {
    const res = await api.get(`/posts?page=${page}&size=${size}`);
    return res.data;
  } catch (error) {
    console.error("게시글 목록 가져오기 실패", error);
    throw error;
  }
};

// 게시글 상세
export const getPost = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.data;
  } catch (error) {
    console.error(`게시글 상세(${id}) 실패`, error);
    throw error;
  }
};

// 게시글 생성
export const createPost = async (data) => {
  try {
    const res = await api.post("/posts", data);
    return res.data;
  } catch (error) {
    console.error("게시글 등록 실패", error);
    throw error;
  }
};

// 게시글 수정
export const updatePost = async (id, data) => {
  try {
    const res = await api.put(`/posts/${id}`, data);
    return res.data;
  } catch (error) {
    console.error(`게시글 수정(${id}) 실패`, error);
    throw error;
  }
};

// 게시글 삭제
export const deletePost = async (id) => {
  try {
    const res = await api.delete(`/posts/${id}`);
    return res.data;
  } catch (error) {
    console.error(`게시글 삭제(${id}) 실패`, error);
    throw error;
  }
};

// 게시글 좋아요
export const likePost = async (id) => {
  try {
    const res = await api.post(`/posts/${id}/like`);
    return res.data;
  } catch (error) {
    console.error(`게시글 좋아요(${id}) 실패`, error);
    throw error;
  }
};
