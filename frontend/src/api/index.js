import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

// Attach JWT token to every request
API.interceptors.request.use((req) => {
  const profile = localStorage.getItem('profile');
  if (profile) req.headers.Authorization = `Bearer ${JSON.parse(profile).token}`;
  return req;
});

// Posts
export const fetchPosts   = ()          => API.get('/posts');
export const createPost   = (newPost)   => API.post('/posts', newPost);
export const updatePost   = (id, post)  => API.patch(`/posts/${id}`, post);
export const deletePost   = (id)        => API.delete(`/posts/${id}`);
export const likePost     = (id)        => API.patch(`/posts/${id}/likePost`);

// Auth
export const signIn = (formData) => API.post('/users/signin', formData);
export const signUp = (formData) => API.post('/users/signup', formData);
