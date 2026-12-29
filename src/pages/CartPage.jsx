import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} from '../features/cart/cartSlice';

function CartPage() {

  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleEmptyCart = () => {
    dispatch(clearCart());
  };

  const grandTotal = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <div className="container my-5">

      <div className="shadow rounded p-4">

        <h2 className="text-center alert alert-dark">Cart Details</h2>

        {
          cartItems.length === 0
            ?
            (
              <div className="text-center py-5">
                <h3 className="text-danger">Your Cart is Empty</h3>
              </div>
            )
            :
            (
              <>
                {
                  cartItems.map((item) => (
                    <div key={item.id} className="row align-items-center border-bottom py-3">

                      {/* Image */}

                      <div className="col-md-2 text-center">
                        <img src={item.thumbnail} alt={item.title} style={{ width: "80px", height: "80px", objectFit: "contain" }} />
                      </div>

                      {/* Title */}

                      <div className="col-md-3"><h6>{item.title}</h6></div>

                      {/* Quantity */}

                      <div className="col-md-3 text-center">

                        <button className="btn btn-danger btn-sm" onClick={() => handleDecrement(item.id)}>-</button>

                        <span className="mx-3 fw-bold">
                          {item.quantity}
                        </span>

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleIncrement(item.id)}
                        >
                          +
                        </button>

                      </div>

                      {/* Price */}

                      <div className="col-md-2 text-end">

                        <div>
                          Price : ${item.price.toFixed(2)}
                        </div>

                        <div className="fw-bold">
                          Subtotal : $
                          {(item.price * item.quantity).toFixed(2)}
                        </div>

                      </div>

                      {/* Remove */}

                      <div className="col-md-2 text-end">

                        <button
                          className="btn btn-outline-danger"
                          onClick={() => handleRemove(item.id)}
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  ))
                }

                <hr />

                <div className="d-flex justify-content-between align-items-center mt-4">

                  <button
                    className="btn btn-danger"
                    onClick={handleEmptyCart}
                  >
                    Empty Cart
                  </button>

                  <h3 className="text-success">
                    Total : ${grandTotal.toFixed(2)}
                  </h3>

                </div>

              </>

            )
        }

      </div>

    </div>
  );
}

export default CartPage;



// import React, { useEffect, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import { decrementQuantity, incrementQuantity } from '../features/cart/cartSlice';

// function CartPage() {
//   const cartItems = useSelector((state) => state.cart.cartItems);

//   const dispatch = useDispatch();


//   const handleIncrement = (id) => {
//     console.log("increment item id is", id)
//     dispatch(incrementQuantity(id));
//   }

//   const handleDecrement = (id) => {
//     console.log("decrement item id is", id)
//     dispatch(decrementQuantity(id));
//   }



//   console.log("Cart Data on cart page is", cartItems)


//   return (
//     <>
//       <div className='shadow p-4 w-75 mx-auto my-5 rounded'>
//         <h1 className='text-center alert alert-dark text-uppercase'>Cart Detail</h1>

//         {
//           cartItems.map((item, index) => (
//             <div key={index} className='d-flex justify-content-between align-items-center border-bottom py-2 px-3'>

//               <div className='d-flex align-items-center w-50'>
//                 <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
//                 <span className='ms-2'>{item.title}</span>
//               </div>

//               <div className='w-25 text-center'>
//                 <button className='btn btn-sm btn-outline-danger px-3 me-4' onClick={() => handleDecrement(item.id)}>-</button>
//                 <span className=''>{item.quantity}</span>
//                 <button className='btn btn-sm btn-outline-success px-3 ms-4' onClick={() => handleIncrement(item.id)}>+</button>

//               </div>

//               <span className='w-25 text-end'>${item.price}</span>

//             </div>
//           ))
//         }


//       </div >
//     </>

//   )
// }

// export default CartPage