import React from 'react'
import './product.css'
import { useNavigate } from 'react-router-dom';
function Product({ product }) {

  const navigate = useNavigate()

  const handleClick = (id) => {
    console.log("clicked on product", id);
    navigate(`/productDetail/${id}`)

  }


  return (
    <>

      <div className="card" style={{ width: "18rem" }} onClick={() => handleClick(product.id)}>
        <img src={product.image} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title text-secondary">{product.title}</h5>
          <p className="card-text">{product.description}</p>
          <a href="#" className="btn text-white" style={{ backgroundColor: "#7888b4" }}>Show Detail</a>
        </div>
      </div>

    </>
  )
}

export default Product