import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ModelPage from './pages/Model'
import VideoHubPage from './pages/Videos'
import ResourcesPage from './pages/Resources'
import TopicDetail from './pages/lms/TopicDetail'

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/model" element={<ModelPage />} />
            <Route path="/videos" element={<VideoHubPage />} />
            <Route path="/videos/:topicId" element={<TopicDetail />} />
            <Route path="/resources" element={<ResourcesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
