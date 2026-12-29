import React from 'react'
import Products from '../components/Products'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Layout({ children }) {

  return (
    <>
      <Navbar />
      {
        !children ? <Products /> : children
      }

      <Footer />
    </>
  )
}

export default Layout