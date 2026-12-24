import React, { useState } from 'react'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useGetAllProductsQuery } from '../features/productApi';
import './Home.css';
import { addToCart, logout } from '../features/cartSlice';
import { Link } from 'react-router-dom';
import { formatName, formatPrice, imageUrl, sorters } from '../utils';
import Registration from './auth/Registration';
import Login from './auth/Login';
import Navbar from './Navbar';
import { API_URL } from '../api';

const Home = (props) => {
  const {data,error,isLoading,refetch} = useGetAllProductsQuery();
  const cartItems = useSelector((state)=>state.cart.cartItems);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const dispatch = useDispatch();

  const handleAddToCart = (product)=>{
    dispatch(addToCart(product))
  }
  const handleSuccessfulAuth = (data) => {
    props.handleLogin(data);
  };

  const handleLogoutClick = () => {
    axios.delete(`${API_URL}/logout`, {withCredentials: true}).then(response=>{
      props.handleLogout();
      dispatch(logout())
    }).catch(error=>{
      console.log("logout error", error);
    });
  };

  const handleSessions =  ()=> {
    props.handleSessions(!props.loginPage);
  }

  if (isLoading) {
    return <p className='page-message' role='status'>Loading the shop… The first visit in a while can take about a minute.</p>;
  }

  if (error) {
    return (
      <div className='page-message' role='alert'>
        <h1>The shop couldn't load</h1>
        <p>We couldn't reach the server. Check your connection and try again.</p>
        <button className='btn' onClick={refetch}>Try again</button>
      </div>
    );
  }

  const products = [...(data || [])].sort(sorters.newest);

  if (props.loggedInStatus === "NOT_LOGGED_IN") {
    return (
      <main className='auth'>
        <div className='auth-photos' aria-hidden='true'>
          {products.filter(imageUrl).slice(0, 6).map(product=> (
            <img key={product.id} src={imageUrl(product)} alt='' />
          ))}
        </div>
        <div className='auth-panel'>
          <p className='auth-brand'>Online Apple Shop</p>
          {props.loginPage ? (
            <>
              <Login handleSuccessfulAuth={handleSuccessfulAuth}/>
              <p className='auth-switch'>New here? <button onClick={handleSessions}>Create an account</button></p>
            </>
          ) : (
            <>
              <Registration handleSuccessfulAuth={handleSuccessfulAuth} />
              <p className='auth-switch'>Already have an account? <button onClick={handleSessions}>Log in</button></p>
            </>
          )}
        </div>
      </main>
    );
  }

  const featured = products[0];
  const visible = products
    .filter(product=> formatName(product.name).toLowerCase().includes(search.trim().toLowerCase()))
    .sort(sorters[sort]);
  const quantityInCart = (product)=> cartItems.find(item=> item.id === product.id)?.cartQuantity;

  return (
    <div className='home-container'>
      <Navbar>
        {props.isAdmin && <Link className='orders-link' to='/orders'>Orders</Link>}
        <button className='logout-btn' onClick={()=>handleLogoutClick()}>Logout</button>
      </Navbar>
      {featured && (
        <section className='hero'>
          <div className='hero-text'>
            <h1>{formatName(featured.name)}</h1>
            <p>{featured.description}</p>
            <p className='hero-price'>{formatPrice(featured.price)}</p>
            <button className='btn' onClick={()=>handleAddToCart(featured)}>Add to cart</button>
          </div>
          {imageUrl(featured) && <img src={imageUrl(featured)} alt={formatName(featured.name)} />}
        </section>
      )}
      <main className='wrap'>
        <div className='shop-bar'>
          <h2 className='head'>New arrivals</h2>
          <input type='search' aria-label='Search phones' placeholder='Search phones' value={search} onChange={(event)=>setSearch(event.target.value)} />
          <select aria-label='Sort by' value={sort} onChange={(event)=>setSort(event.target.value)}>
            <option value='newest'>Newest first</option>
            <option value='priceLow'>Price: low to high</option>
            <option value='priceHigh'>Price: high to low</option>
          </select>
        </div>
        {visible.length === 0 && (
          <p className='no-results'>{search ? `No phones match "${search}".` : 'No phones in the shop yet.'}</p>
        )}
        <div className='products'>
          {visible.map(product=> (
            <article key={product.id} className='product'>
              <div className='product-photo'>
                {imageUrl(product) && <img src={imageUrl(product)} alt={formatName(product.name)} loading='lazy' />}
              </div>
              <h3>{formatName(product.name)}</h3>
              <p className='product-description'>{product.description}</p>
              <div className='product-buy'>
                <span className='price'>{formatPrice(product.price)}</span>
                <button className='btn' aria-label={`Add ${formatName(product.name)} to cart`} onClick={()=>handleAddToCart(product)}>
                  {quantityInCart(product) ? `Add another (${quantityInCart(product)})` : 'Add to cart'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Home;
