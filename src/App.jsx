import React from 'react'
import Home from './pages/Home/Home'
import Movies from './pages/Movies/Movies'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Shows from './pages/Shows/Shows'
import Songs from './pages/Songs/Songs'
import PodCasts from './pages/PodCasts/PodCasts'
import MoviePlayer from './components/Movies/MoviePlayer'
import SeeMovies from './pages/Movies/SeeMovies'
import Authentication from './pages/Authentication/Authentication'
import ScrollToTop from './components/ScrollOnTop'


const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Movies" element={<Movies />} />
        <Route path="/Shows" element={<Shows />} />
        <Route path="/Songs" element={<Songs />} />
        <Route path="/Podcasts" element={<PodCasts />} />
        <Route path="/user/login" element={<Authentication formType={true} />} />
        <Route path="/user/signup" element={<Authentication formType={false} />} />
        <Route path="/Movies/:id" element={<SeeMovies />} />
      </Routes>
    </Router >
  )
}

export default App