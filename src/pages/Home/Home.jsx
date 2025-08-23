import React from 'react'
import Navbar from '../../components/Navbar'
import SearchBar from '../../components/SearchBar'
import { Home } from 'lucide-react'
import HomeSlider from './HomeSlider'
import LoginForm from '../Authentication/Authentication'

const LoadingPage = () => {
  return (
    <div>
      <Navbar />
      <SearchBar />
      <HomeSlider />
      <LoginForm />
    </div>
  )
}

export default LoadingPage