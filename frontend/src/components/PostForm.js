import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Paper, Box } from '@mui/material';
import FileBase from 'react-file-base64';
import { useDispatch, useSelector } from 'react-redux';
import { createPost, updatePost } from '../actions';

const PostForm = ({ currentId, setCurrentId }) => {
  const dispatch = useDispatch();
  const profile  = JSON.parse(localStorage.getItem('profile'));
  const post     = useSelector((state) => currentId ? state.posts.find((p) => p._id === currentId) : null);

  const [formData, setFormData] = useState({ title: '', message: '', tags: '', selectedFile: '' });

  useEffect(() => {
    if (post) setFormData({ title: post.title, message: post.message, tags: post.tags?.join(','), selectedFile: post.selectedFile });
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData, tags: formData.tags.split(',').map((t) => t.trim()), name: profile?.result?.name };
    if (currentId) dispatch(updatePost(currentId, data));
    else dispatch(createPost(data));
    clear();
  };

  const clear = () => { setCurrentId(null); setFormData({ title: '', message: '', tags: '', selectedFile: '' }); };

  if (!profile?.result) return (
    <Paper sx={{ p: 3, borderRadius: 2, textAlign: 'center' }}>
      <Typography variant="body1">Please sign in to create or edit memories.</Typography>
    </Paper>
  );

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>{currentId ? 'Edit Memory' : 'Create a Memory'}</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="Title"   value={formData.title}   onChange={(e) => setFormData({ ...formData, title: e.target.value })}   required fullWidth />
        <TextField label="Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required fullWidth multiline rows={3} />
        <TextField label="Tags (comma separated)" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} fullWidth />
        <FileBase type="file" multiple={false} onDone={({ base64 }) => setFormData({ ...formData, selectedFile: base64 })} />
        <Button type="submit" variant="contained" fullWidth>{currentId ? 'Update' : 'Submit'}</Button>
        <Button variant="outlined" fullWidth onClick={clear}>Clear</Button>
      </Box>
    </Paper>
  );
};

export default PostForm;
