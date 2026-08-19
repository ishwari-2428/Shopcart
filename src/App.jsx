import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'
import MyProductList from './Pages/MyProductList.jsx'
import UseEffect_Demo from './UseEffect/UseEffect_Demo.jsx'
import Products from './Pages/Products.jsx'
import ControlInputForm from './Forms/ControlInputForm.jsx'
import ProductInfo from './Pages/ProductInfo.jsx'
import ErrorBoundary from './Pages/ErrorBoundary.jsx'
import Counter from './Memorization/Counter.jsx'
import Counter2 from './Memorization/Counter2.jsx'
import Users from './Memorization/Users.jsx'




function App() {

 var[theme,setTheme]= useState("light");
 const changeTheme=()=>{
  setTheme(()=>theme==="light"? "dark":"light");  //ternary operator used here
 }

  

  return (
    <div style={{background:theme==="light"?"white":"black", color:theme==="light"?"black":"white"}}>
    
      <Navbar theme={theme} changeTheme={changeTheme}></Navbar>
  
      <Outlet/>
   {/*<UseEffect_Demo></UseEffect_Demo>*/}
    {/*<ErrorBoundary><ProductInfo></ProductInfo></ErrorBoundary>*/}

    {/* <Counter></Counter>
    <Counter2></Counter2> */}

   <Users></Users>
    
    </div>
  )
}

export default App
