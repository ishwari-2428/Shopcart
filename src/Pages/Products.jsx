import React from 'react'
import { useState } from 'react';
import{ useEffect} from 'react';
import MyProductList from './MyProductList';

const Products = () => {
  var[products,setProducts]=useState([]);
  useEffect(()=>{loadProductData();},[]);  //whenever page load,refresh it wil be called

  var loadProductData= async()=>{
    var res=await fetch("https://fakestoreapi.com/products");
    var data=await res.json();
    setProducts(data);

  }
  return (
    <div>
      <div className="cart-container">
        {products.map((product)=>{
          var {image,title,price,category}=product;  //destructuring of the product object
          return (
            
             /* <MyProductList image={image} title={title} price={price} category={category}></MyProductList>*/
                <MyProductList product={product}></MyProductList>

            
            /*<div className='card'>
              <img src={image} width="150px"/>
             <h5>{title}</h5>
             <h5>{price}</h5>
             <h5>{category}</h5>
           
            </div>*/

          )
        })}

      </div>
    </div>
  )
}

export default Products
