import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProjectsPage from './pages/ProjectsPage';

// Компоненти-заглушки для інших сторінок портфоліо
const Home = () => (
  <div style={{ padding: '20px' }}>
    <h2>Вітаю у моєму портфоліо!</h2>
    <p>Я студент 2-го курсу Комп'ютерних Наук.</p>
  </div>
);

const Contacts = () => (
  <div style={{ padding: '20px' }}>
    <h2>Контакти</h2>
    <p>Email: ivan.pikalov@example.com</p>
  </div>
);

const Footer = () => (
  <footer style={{ textAlign: 'center', padding: '20px', color: '#7f8c8d', borderTop: '1px solid #ddd', marginTop: '40px' }}>
    <p>&copy; 2026 Портфоліо. Усі права захищені.</p>
  </footer>
);

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main style={{ minHeight: '70vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;