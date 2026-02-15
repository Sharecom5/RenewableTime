import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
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

import ScrollToTop from './components/common/ScrollToTop';

function App() {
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
          <Route path="news" element={<Category />} />
          <Route path="news/:id" element={<Article />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path=":id" element={<Category />} />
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
