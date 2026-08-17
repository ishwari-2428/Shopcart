import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = ({theme,changeTheme}) => {
  return (
    <div>
      <nav className='navcss' style={{background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>
      <Link to="/" style={{marginRight:"20px",background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>Home</Link>
      <Link to="/products" style={{marginRight:"20px",background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>Products</Link>
      <Link to="/cart" style={{marginRight:"20px",background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>Cart</Link>
      <Link to="/login" style={{marginRight:"20px",background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>Login</Link>
       <Link to="/register" style={{marginRight:"20px",background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>Register</Link> 
       <button onClick={changeTheme}>{theme==="light"?"Dark Mode":"Light Mode"}</button>
      </nav>
    </div>
  )
}

export default Navbar



