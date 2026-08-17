import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { RouterProvider} from 'react-router-dom';
import router from './router.jsx';
import { CartProvider } from './Pages/CartContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
   {/*<App />*/}
    <CartProvider> 
   <RouterProvider  router={router}></RouterProvider>  { /*cartprovider will pass the data to all the components isnide the router */}
   </CartProvider>
  </StrictMode>,
)
