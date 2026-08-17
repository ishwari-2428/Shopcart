import React from 'react'
import { CartContext } from './CartContext'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {

     var {cart,removeFromCart}=useContext(CartContext);
     const navigate =useNavigate();
     //var prdno=cart.length;
     var count=0;
     cart.forEach((ele)=>{count=count+1});
     var number=count;
  return (
    <div>

          <h2 style={{textAlign:"center", margin:"20px"}}>My Cart Products</h2>
         {/*<h3 style={{fontSize:"25px" ,textAlign:"center",background:"lightblue"}}>{prdno}</h3>*/}
    <h3 style={{textAlign:"center"}}>{number}</h3>
         {cart.map(product=>
         (<div className='cart-item'>
          <img src={product.image} width="150px"></img>
          <h4>Title: {product.title}</h4>
          <h4>Price:{product.price}</h4>
          <button  className="remove" onClick={()=>removeFromCart(product.id)}>Remove</button>
          <button className='pay' onClick={()=>navigate("/payment")}>Proceed to Payment</button>
      </div>
         ))}



    </div>
  )
}

export default Cart;
