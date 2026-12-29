import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

  const cart = useSelector((state) => state.cart)
  const navigate = useNavigate()


  console.log("Cart are", cart)
  console.log("Total cart items are", cart.cartItems.length)


  const handleCart = () => {
    navigate("/cart")
  }


  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light" id="myNav">

        <div className="container-fluid px-5">
          <Link className="navbar-brand" to="/">Cart Application</Link>
          <div className="cart-icon" onClick={handleCart}>
            <i className="fas fa-shopping-cart" />
            <span>{cart.cartItems.length}</span>
          </div>

        </div>
      </nav>
    </>
  )
}

export default Navbar