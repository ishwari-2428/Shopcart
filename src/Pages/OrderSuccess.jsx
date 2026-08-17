import React from 'react'
import { useNavigate } from 'react-router-dom'

const OrderSuccess = () => {
    var navigate=useNavigate();
  return (
    <div>
      <div className="success-container">
        <div className="success-card">
            <h4>Order Placed Succesfully</h4>
            <h5>Thank You for shopping with ShopKart</h5>
            <button onClick={()=>navigate("/")}>Continue Shopping</button>
        </div>

      </div>
    </div>
  )
}

export default OrderSuccess
