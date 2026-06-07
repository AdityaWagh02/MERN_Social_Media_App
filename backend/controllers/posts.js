const Post = require('../models/Post');
const mongoose = require('mongoose');

// GET all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// POST create a post
exports.createPost = async (req, res) => {
  const post = new Post({ ...req.body, creator: req.userId, createdAt: new Date() });
  try {
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(409).json({ message: err.message });
  }
};

// PATCH update a post
exports.updatePost = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: 'No post with that ID' });
  const updated = await Post.findByIdAndUpdate(id, { ...req.body, id }, { new: true });
  res.json(updated);
};

// DELETE a post
exports.deletePost = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: 'No post with that ID' });
  await Post.findByIdAndDelete(id);
  res.json({ message: 'Post deleted successfully.' });
};

// PATCH like/unlike a post
exports.likePost = async (req, res) => {
  const { id } = req.params;
  if (!req.userId) return res.status(401).json({ message: 'Unauthenticated' });
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: 'No post with that ID' });

  const post = await Post.findById(id);
  const idx = post.likes.findIndex((uid) => uid === String(req.userId));
  if (idx === -1) post.likes.push(req.userId);
  else post.likes = post.likes.filter((uid) => uid !== String(req.userId));

  const updated = await Post.findByIdAndUpdate(id, post, { new: true });
  res.json(updated);
};
