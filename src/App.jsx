import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { Helmet } from 'react-helmet-async';
import HomePage from './pages/HomePage';
import Article from './pages/Article';
import Category from './pages/Category';
import Search from './pages/Search';
import Contact from './pages/Contact';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Advertise from './pages/Advertise';
import Disclaimer from './pages/Disclaimer';
import Newsletters from './pages/Newsletters';
import LiveMarkets from './pages/LiveMarkets';
import AdminDashboard from './pages/admin/AdminDashboard';
import NewsResolver from './pages/NewsResolver';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  const location = useLocation();

  // Fetch Global Site Head (Favicon, Analytics, WPCode)
  useEffect(() => {
    const fetchGlobalHead = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_BASE_URL || 'https://admin.thebharatmirror.com/wp-json';

        // 1. Fetch Favicon
        try {
          const rootRes = await fetch(apiBase);
          if (rootRes.ok) {
            const root = await rootRes.json();
            if (root.site_icon_url) {
              let link = document.querySelector("link[rel~='icon']");
              if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.head.appendChild(link);
              }
              link.href = root.site_icon_url;
            }
          }
        } catch (err) { }

      } catch (error) {
        console.error('Global site data error:', error);
      }
    };

    fetchGlobalHead();
  }, []);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="search" element={<Search />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="advertise" element={<Advertise />} />
          <Route path="disclaimer" element={<Disclaimer />} />
          <Route path="newsletters" element={<Newsletters />} />
          <Route path="markets" element={<LiveMarkets />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path=":id" element={<NewsResolver />} />
          <Route path="*" element={
            <div className="flex items-center justify-center min-h-[50vh]">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">404 - Page Not Found</h1>
            </div>
          } />
        </Route>
      </Routes>
    </>
  );
}

export default App;
