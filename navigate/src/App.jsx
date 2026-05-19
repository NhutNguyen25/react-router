import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

// BrowserRouter: thành phần bao bọc toàn bộ ứng dụng, giúp quản lý điều hướng
// Routes: chứa các Route nơi khai báo các tuyến đường Route
// Route: Định nghĩa từng đường một cụ thể
// Link: thay thế thẻ a, tạo điều kiện liên kết để điều hướng URL

function App() {
  return (
    <BrowserRouter>
    <nav>
      <ul style={{ display: 'flex', listStyleType: 'none', gap: '60px', padding: 0 }}>
        <li> <Link to="/">Home</Link> </li>
        <li> <Link to="/about">About</Link> </li>
        <li> <Link to="/contact">Contact</Link> </li>
      </ul>
    </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;