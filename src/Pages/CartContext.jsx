import { createContext } from "react";
import { useState } from "react";

 export const CartContext=createContext();

  export const CartProvider=({children})=>{
     var[cart,setCart]=useState([]);

    const addToCart=(product)=>{
        setCart([...cart,product])
    }

    const removeFromCart=(id)=>{ //2
        setCart(cart.filter((item)=>item.id!=id)) //1!=2 true,2!=2, 3!=2
    }  

    return(<CartContext.Provider value={{cart,addToCart,removeFromCart}} >
        {children}
    </CartContext.Provider>)
}


     