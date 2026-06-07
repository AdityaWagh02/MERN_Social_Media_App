import React, { useState } from 'react';
import { Paper, Typography, TextField, Button, Grid, Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { signin, signup } from '../actions';

const initialState = { firstName: '', lastName: '', email: '', password: '' };

const Auth = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const dispatch  = useDispatch();
  const navigate  = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) dispatch(signup(formData, navigate));
    else dispatch(signin(formData, navigate));
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
      <Paper elevation={4} sx={{ p: 4, width: '100%', maxWidth: 420, borderRadius: 2 }}>
        <Typography variant="h5" align="center" sx={{ mb: 3, fontWeight: 700 }}>
          {isSignup ? 'Sign Up' : 'Sign In'}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {isSignup && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="First Name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} fullWidth required />
              </Grid>
              <Grid item xs={6}>
                <TextField label="Last Name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} fullWidth required />
              </Grid>
            </Grid>
          )}
          <TextField label="Email"    type="email"    value={formData.email}    onChange={(e) => setFormData({ ...formData, email: e.target.value })}    fullWidth required />
          <TextField label="Password" type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} fullWidth required />
          <Button type="submit" variant="contained" fullWidth size="large">{isSignup ? 'Sign Up' : 'Sign In'}</Button>
          <Button variant="text" fullWidth onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Auth;
