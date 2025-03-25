import './index.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from 'react';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Booking from './pages/Booking.jsx';
import Navbar from './components/Navbar.jsx';

import aboutData from './content/about.json';
import homeData from './content/home.json';

function App() {
  const [language, setLanguage] = useState<keyof typeof homeData>(() => {
    return (localStorage.getItem('language') as keyof typeof homeData) || 'fr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language; 
  }, [language]);

  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('currentPage') || '';
  });

  useEffect(() => {
    localStorage.setItem('currentPage', currentPage);
  }, [currentPage]);

  const breakPoint = 950;

  const aboutContent = aboutData[language];
  const homeContent = homeData[language];

  return (
    <Router>
      <Navbar language={language} setLanguage={setLanguage} currentPage={currentPage} setCurrentPage={setCurrentPage} breakPoint={breakPoint} />
      <>
        <Routes>
          <Route path="/" element={<Home content={homeContent} />} />
          <Route path="/about" element={<About breakPoint={breakPoint} content={aboutContent} />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </>
    </Router>
  );
}

export default App;