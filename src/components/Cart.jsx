import React from 'react'
import './Cart.css'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { addToCart, clearCart, decreaseCart, removeFromCart } from '../features/cartSlice';
import { formatName, formatPrice, imageUrl } from '../utils';
import Navbar from './Navbar';

const Cart = (props) => {
  const cart = useSelector((state)=>state.cart);
  const dispatch = useDispatch();

  const hanldeRemoveFromCart = (cartItem)=> {
    dispatch(removeFromCart(cartItem));
  };
  const handleDecreaseCart =(cartItem)=> {
    dispatch(decreaseCart(cartItem));
  };

  const hanldeIncrease =(cartItem)=>{
    dispatch(addToCart(cartItem))
  }

  const clearAllCart = ()=> {
    dispatch(clearCart())
  }
  return (
    <div className='cart-container'>
      <Navbar />
      <main className='wrap'>
      <h1 className='shop-cart'>Your cart</h1>
      {cart.cartItems.length === 0 ? (
        <div className='start-shopping'>
          <p>Your cart is empty.</p>
          <Link to="/" className='btn'>Start shopping</Link>
        </div>
      ):(<div className='cart-layout'>
        <div>
          <ul className='cart-items'>
            {cart.cartItems.map(cartItem =>(
              <li className='cart-item' key={cartItem.id}>
                {imageUrl(cartItem) ? <img src={imageUrl(cartItem)} alt='' /> : <span />}
                <div className='cart-product'>
                  <h2>{formatName(cartItem.name)}</h2>
                  <p>{formatPrice(cartItem.price)} each</p>
                  <button className='text-button' aria-label={`Remove ${formatName(cartItem.name)}`} onClick={()=>hanldeRemoveFromCart(cartItem)}>Remove</button>
                </div>
                <div className='cart-product-qualtity'>
                  <button aria-label={`One less ${formatName(cartItem.name)}`} onClick={()=> handleDecreaseCart(cartItem)}>−</button>
                  <span className='count'>{cartItem.cartQuantity}</span>
                  <button aria-label={`One more ${formatName(cartItem.name)}`} onClick={()=> hanldeIncrease(cartItem)}>+</button>
                </div>
                <div className='cart-product-total-price'>
                  {formatPrice(cartItem.price * cartItem.cartQuantity)}
                </div>
              </li>
            ))}
          </ul>
          <button className='text-button clear-cart' onClick={()=> clearAllCart()}>Clear cart</button>
        </div>
        <div className="cart-summary">
          <div className="cart-checkout">
            <div className="subtotal">
              <span>Subtotal</span>
              <span className='amount'>{formatPrice(cart.cartTotalAmount)}</span>
            </div>
            <p>Free shipping Available</p>
            <button>Payment</button>
            <div className='continue-shopping'>
              <Link to="/">Continue shopping</Link>
            </div>
          </div>
        </div>
      </div>
      )}
      </main>
    </div>
  );
};

export default Cart
