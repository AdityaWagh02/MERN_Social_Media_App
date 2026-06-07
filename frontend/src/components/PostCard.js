import React from 'react';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Chip, Box } from '@mui/material';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { likePost, deletePost } from '../actions';

const PostCard = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();
  const profile  = JSON.parse(localStorage.getItem('profile'));
  const userId   = profile?.result?._id || profile?.result?.sub;

  return (
    <Card elevation={3} sx={{ borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {post.selectedFile && (
        <CardMedia component="img" height="180" image={post.selectedFile} alt={post.title} />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary">{post.name} · {moment(post.createdAt).fromNow()}</Typography>
        <Typography variant="h6" sx={{ mt: 1, fontWeight: 600 }}>{post.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{post.message}</Typography>
        <Box sx={{ mt: 1 }}>
          {post.tags?.map((tag) => <Chip key={tag} label={`#${tag}`} size="small" sx={{ mr: 0.5, mt: 0.5 }} />)}
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" startIcon={<ThumbUpIcon />} onClick={() => dispatch(likePost(post._id))} disabled={!userId}>
          {post.likes?.length} Like{post.likes?.length !== 1 ? 's' : ''}
        </Button>
        {userId === post.creator && (
          <>
            <Button size="small" startIcon={<EditIcon />} onClick={() => setCurrentId(post._id)}>Edit</Button>
            <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => dispatch(deletePost(post._id))}>Delete</Button>
          </>
        )}
      </CardActions>
    </Card>
  );
};

export default PostCard;
