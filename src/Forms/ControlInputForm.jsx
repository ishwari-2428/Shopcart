import React from 'react'
import { useState } from 'react'

const ControlInputForm = () => {
    var[name,setName]=useState();
    var[email,setEmail]=useState();
    var[age,setAge]=useState();
   
     var changeName=(e)=>{
        setName(e.target.value);
        console.log(e.target.value);

     }

     var changeEmail=(e)=>{
        setEmail(e.target.value);
         console.log(e.target.value);
     }

   var chnageAge=(e)=>{
        setAge(e.target.value);
        console.log(e.target.value);
   }

   var handleSubmit=(e)=>{
    e.preventDefault();  //event handler that avoids cleaning up the data after submit.
    var user={name,email,age};
    console.log(user);
    alert("Registration done succesfully")
   }
  return (
    <div>
      <h4>Registration Form using ControlInputForm</h4>
      <form onSubmit={handleSubmit}>
        <label>User Name</label>
        <input type="text"  name="uname" onChange={changeName}></input><br/>

        <label> User Email</label>
        <input type="email" name="uemail" onChange={changeEmail}></input><br/>

        <label>User age</label>
        <input type="number" name="uage" onChange={chnageAge}></input><br/>

        <button type="submit">Submit</button>
        
      </form>

      console.log({name}---------{email} -----------{age});

    </div>
  )
}

export default ControlInputForm
