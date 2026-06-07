import React, { useState, useEffect } from 'react';
import { Grid, CircularProgress } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getPosts } from '../actions';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';

const Home = () => {
  const dispatch  = useDispatch();
  const posts     = useSelector((state) => state.posts);
  const [currentId, setCurrentId] = useState(null);

  useEffect(() => { dispatch(getPosts()); }, [dispatch]);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <PostForm currentId={currentId} setCurrentId={setCurrentId} />
      </Grid>
      <Grid item xs={12} md={8}>
        {!posts.length ? (
          <CircularProgress />
        ) : (
          <Grid container spacing={2}>
            {posts.map((post) => (
              <Grid item xs={12} sm={6} key={post._id}>
                <PostCard post={post} setCurrentId={setCurrentId} />
              </Grid>
            ))}
          </Grid>
        )}
      </Grid>
    </Grid>
  );
};

export default Home;
