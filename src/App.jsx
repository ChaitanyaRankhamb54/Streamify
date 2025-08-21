import React from 'react'
import Home from './components/Home/Home'
import Movies from './components/Movies/Movies'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Shows from './components/Shows/Shows'
import Songs from './components/Songs/Songs'
import PodCasts from './components/PodCasts/PodCasts'


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Movies" element={<Movies />} />
        <Route path="/Shows" element={<Shows />} />
        <Route path="/Songs" element={<Songs />} />
        <Route path="/Podcasts" element={<PodCasts />} />
      </Routes>
    </Router >
  )
}

export default App