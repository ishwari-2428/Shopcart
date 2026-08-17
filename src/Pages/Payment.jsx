import React from 'react'
import { CartContext, CartProvider } from './CartContext'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  var navigate=useNavigate();
    var{cart}=useContext(CartContext);
    var total=cart.reduce((sum,item)=>sum+item.price,0);
    var handlePayment=()=>{
        alert("Payment Done successfully");
        navigate("/success");
    }

  return (
    <div>
        <div className="payment-container">
            <div className="payment-card">
                <h4>Payment</h4>
                <p>Total: {total}</p>
                 <input type="text"  placeholder="Card Holder Name"  />
                 <input type="number"  placeholder="Card Number"  />
                <input type="date"  placeholder="Expiry Date"  />
                 <input type="number"  placeholder="CVV"  />
                 <button onClick={handlePayment}>Pay now</button>
            </div>

        </div>
      
    </div>
  )
}

export default Payment
