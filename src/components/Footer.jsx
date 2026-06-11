import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-gray-950 text-gray-500 text-center p-6 border-t border-gray-800 mt-8'>
      <p className='text-sm'>
        &copy; 2026 DOKO{" "}
        <span className='text-orange-400 font-semibold'>
          MART
        </span>
        . All Rights Reserved.
      </p>

      <p className='text-xs mt-2 text-gray-400'>
        Designed & Developed by{" "}
        <span className='text-orange-400 font-semibold hover:underline cursor-pointer'>
          Wasim Akhtar
        </span>
      </p>
    </footer>
  )
}

export default Footer