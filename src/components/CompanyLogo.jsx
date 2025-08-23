import React from 'react'
import logo from '../assets/logo.png'

const CompanyLogo = () => {
  return (
    <div className="flex flex-col justify-center mt-6 ml-8 ">
      <div className="flex items-center space-x-4">
        <p className='text-white/90 font-bold text-3xl max-sm:text-xl max-md:text-2xl'>Streamify</p>
        <img src={logo} alt="Company Logo" 
        className="h-20 w-auto max-sm:h-12 max-md:h-16" />
      </div>
      <h2 className='text-gray-400 font-semibold max-sm:text-sm max-md:text-base'>Best Streaming Service...</h2>
    </div>
  )
}

export default CompanyLogo
        