import { createBrowserRouter } from "react-router-dom";
import App from "./App"; 
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Cart from "./Pages/Cart";
import Register from "./Pages/Register";
import Products from "./Pages/Products";
import MultiInputForm from "./Forms/MultiInputForm";
import Payment from "./Pages/Payment";
import OrderSuccess from "./Pages/OrderSuccess"

const router=createBrowserRouter([

    {
        path:"/", element:<App/>,
        children:[
                  {path:"" ,element:<Home/> },
                  {path:"products" ,element:<Products/>},
                  { path:"login" ,element:<Login/>},
                  {  path:"cart" , element:<Cart/>},
                 // {  path:"register" ,element:<ControlInputForm/>}
                  {  path:"register" ,element:<MultiInputForm/>},
                  {  path:"payment" ,element:<Payment/>},
                    {  path:"success" ,element:<OrderSuccess/>}
        ]

    }

]);
export default router;

