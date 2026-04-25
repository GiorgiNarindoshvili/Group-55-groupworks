import React from 'react'
import { Routes, Route } from "react-router-dom"
import Api from './components/Api.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/footer.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import Main from './components/Main.jsx';
import Login from './components/Login.jsx'
import Cart from './components/Cart.jsx'
import WishList from './components/wishlist.jsx';
import Checkout from './components/Paymoney.jsx';


const App = () => {
  return (
    <>
    <Nav/>
   
    
    <Routes>
     
      <Route path='/' element={<Main/>} />
      <Route path='/products' element={<Api/>}/>
      <Route path='/products/:id' element={<ProductDetail/>}/> 
      <Route path='/login'element = {<Login/>}/>
      <Route path='/cart'element = {<Cart/>}/>
      <Route path='/wishlist' element = {<WishList/>}/>
      <Route path='/Paynow' element = {<Checkout/>}/>
    </Routes><br /><br /><br />
    <Footer/>
  </>
  )
}

export default App;




