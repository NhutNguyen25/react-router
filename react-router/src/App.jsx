import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home from "./components/Home";
import Login from "./components/About";
import Register from "./components/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;