import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import VideoDetail from './pages/VideoDetail';
import Reports from './pages/Reports';
import ReportDetail from './pages/ReportDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="video/:id" element={<VideoDetail />} />
          <Route path="reports" element={<Reports />} />
          <Route path="report/:id" element={<ReportDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;