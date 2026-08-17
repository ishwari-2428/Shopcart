import  {useEffect } from 'react'
import {useState} from 'react'

const UseEffect_Demo = () => {

  useEffect(()=>{
    alert("Good morning students");
  },[]);

  var [name,setName]=useState("Ishwari"); //setName is dispatcher function
  var changeName=()=>{   //changeName  calls setName function
    setName("Poorva");
  }

  return (
    <div>
     <h3>{name}</h3>
     <button onClick={changeName}>Change Name</button>  
      
    </div>
  )
}

export default UseEffect_Demo
