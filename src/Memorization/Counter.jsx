import React from 'react'
import Product from './Product';
import { useState } from 'react';

const Counter = () => {
var  [count, setCount] = useState(0);

  return (

    <div>
     <h4> Count: {count}</h4>
     <button onClick={()=>{setCount(count+1)}}>Increment</button>

     <Product name="laptop"></Product>
    </div>
  )
}

export default Counter
