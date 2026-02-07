import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Article from './pages/Article';
import Category from './pages/Category';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="news" element={<Category />} />
        <Route path="article/:id" element={<Article />} />
        <Route path="category/:id" element={<Category />} />
        <Route path="*" element={
          <div className="flex items-center justify-center min-h-[50vh]">
            <h1 className="text-2xl font-bold text-gray-600">404 - Page Not Found</h1>
          </div>
        } />
      </Route>
    </Routes>
  );
}

export default App;
