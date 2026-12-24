import React from 'react'
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <main className='notfound'>
        <h1>Page not found</h1>
        <p>This page doesn't exist or has moved.</p>
        <Link to="/" className='btn'>Go to the shop</Link>
    </main>
  )
}

export default NotFound
