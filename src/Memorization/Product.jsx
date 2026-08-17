import React from "react";
       const Product =function Product({name}){
    console.log("Rendering the ..........product component");

    return(
        <div>
            <h4>{name}</h4>
        </div>
    );
};

export default Product