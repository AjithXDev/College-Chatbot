import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Programs from './pages/Programs';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';

import CollegeChatbot from "./components/Chatbot/Chatbots"

function App() {
  return (
    <Router>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      <CollegeChatbot /> {/* ✔ Correct */}
    </Router>
  );
}

export default App;
