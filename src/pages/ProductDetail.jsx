import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { addToCart } from '../features/cart/cartSlice';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const [product, setProduct] = useState({})

  console.log("this is product", id)


  useEffect(() => {
    const fetchParticularProduct = async () => {
      // const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      const data = response.data
      console.log(data);
      setProduct(data)
    }

    fetchParticularProduct()
  }, [])



  const handleAddToCart = () => {
    console.log("product has been sent", product)
    dispatch(addToCart(product))
  }


  return (
    <>
      <div>
        {/* <button className='btn bn-sm btn-secondary px-5 d-block ms-auto my-5 me-4' onClick={() => navigate("/")}>Back</button> */}
        {/* <button className='btn bn-sm btn-secondary px-5 d-block ms-auto my-5 me-4' onClick={() => window.history.back()}>Back</button> */}
      </div>

      <div className="card m-auto" style={{ width: "50rem", minHeight: "80vh" }}>
        <button className='btn bn-sm btn-danger px-5 d-block me-auto my-5 ms-4' onClick={() => navigate("/")}>Back</button>

        <img src={product.thumbnail} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title text-success" >{product.title}</h5>
          <p className="card-text">{product.description}</p>
          <a href="#" className="btn btn-success" onClick={handleAddToCart}>Add To Cart</a>
        </div>
      </div >
    </>
  )
}

export default ProductDetail