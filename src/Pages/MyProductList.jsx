import { useContext } from "react";
import { CartContext } from "./CartContext";

function MyProductList({product})
{

           var {addToCart}=useContext(CartContext);
    return(
         <div className="card">
          {/* <img src={image} width="150px"/> */}
        <div> <img src={product.image} width="150px" /></div>
             <h5>{product.title}</h5>
             <h5>{product.price}</h5>
             <h5>{product.category}</h5>
            <div> <button onClick={()=>addToCart(product)}>Add to Cart</button> </div>
           
    
    </div>)
}
export  default MyProductList;