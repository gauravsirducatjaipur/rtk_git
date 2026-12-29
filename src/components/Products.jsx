import React, { useEffect, useState } from 'react'
import Product from './Product';
import './product.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import data from './data.json'
function Products() {

  const [products, setProducts] = useState([])
  // const [products, setProducts] = useState(data)
  const navigate = useNavigate()

  useEffect(() => {

    const fetchProducts = async () => {
      // const response = await axios.get('https://fakestoreapi.com/products');
      // const data = response.data
      // const response = await axios.get('http://localhost:1300/products');
      const response = await axios.get('https://dummyjson.com/products');
      const data = response.data.products
      console.log("data are", data)
      setProducts(data)
    }

    fetchProducts()
  }, [])



  const handleClick = (id) => {
    console.log("clicked on product", id);
    navigate(`/productDetail/${id}`)
  }



  return (
    <>
      {
        products.length == 0
          ?
          (
            <h1 className='d-flex justify-content-center align-items-center text-warning' style={{ height: '100vh' }}>
              Loading...
            </h1>
          )
          :
          (
            <div className="d-flex flex-wrap justify-content-between gap-4">

              {/* products.map((product, i) => (<Product product={product} key={i} />)) */}

              {
                products.map((product, i) => (
                  <div className="card" style={{ width: "18rem" }} key={i} onClick={() => handleClick(product.id)}>
                    <img src={product.thumbnail} className="card-img-top" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title text-secondary">{product.title}</h5>
                      <p className="card-text">{product.description}</p>
                      <a href="#" className="btn text-white" style={{ backgroundColor: "#7888b4" }}>Show Detail</a>
                    </div>
                  </div>
                ))
              }
            </div>
          )

      }
    </>
  )
}

export default Products