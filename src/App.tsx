import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import ContactPage from './pages/ContactPage'
function App() {
  return (
   <>
   <Header/>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
    <Footer/>
   </>
  )
}

export default App
