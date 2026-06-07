import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from '@mui/material';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';

const App = () => (
  <BrowserRouter>
    <Container maxWidth="xl">
      <Navbar />
      <Routes>
        <Route path="/"      element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<Home />} />
        <Route path="/auth"  element={<Auth />} />
      </Routes>
    </Container>
  </BrowserRouter>
);

export default App;
