import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getTotals } from '../features/cartSlice'

// Children (links, buttons) show between the shop name and the cart.
const Navbar = ({ children }) => {
  const {cartItems, cartTotalQualtity} = useSelector(state=> state.cart)
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(getTotals());
  },[cartItems, dispatch]);

  return (
    <header className='nav-bar'>
      <div className='wrap nav-inner'>
        <Link to="/" className='nav-brand'>Online Apple Shop</Link>
        {children && <div className='nav-actions'>{children}</div>}
        <Link to="/cart" className='nav-bag'>
          Cart
          <span className='bag-quantity'>{cartTotalQualtity}</span>
        </Link>
      </div>
    </header>
  )
}

export default Navbar
