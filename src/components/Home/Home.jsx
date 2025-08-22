import React from 'react'
import Navbar from '../Navbar'
import SearchBar from '../SearchBar'
import { Home } from 'lucide-react'
import HomeSlider from './HomeSlider'

const LoadingPage = () => {
  return (
    <div>
      <Navbar />
      <SearchBar />
      <HomeSlider />
    </div>
  )
}

export default LoadingPage