import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './pages/Layout'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/CartPage'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />} />
          <Route path="/productDetail/:id" element={<Layout><ProductDetail /></Layout>} />
          <Route path="/cart" element={<Layout><CartPage /></Layout>} />
        </Routes>
      </BrowserRouter>



    </>
  )
}

export default App
