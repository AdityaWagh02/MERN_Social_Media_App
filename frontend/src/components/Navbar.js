import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const Navbar = () => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const profile    = JSON.parse(localStorage.getItem('profile'));
  const user       = profile?.result;

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('profile');
    navigate('/auth');
  };

  return (
    <AppBar position="static" color="inherit" elevation={2} sx={{ mb: 3 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h5" component={Link} to="/posts" sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700 }}>
          📸 Memories
        </Typography>
        {user ? (
          <Button variant="contained" color="secondary" onClick={logout}>Logout ({user.name})</Button>
        ) : (
          <Button variant="contained" color="primary" component={Link} to="/auth">Sign In</Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
