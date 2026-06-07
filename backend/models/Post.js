const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  message:      { type: String, required: true },
  name:         { type: String },
  creator:      { type: String },
  tags:         [String],
  selectedFile: String,
  likes:        { type: [String], default: [] },
  createdAt:    { type: Date, default: Date.now },
});

module.exports = mongoose.model('Post', postSchema);
