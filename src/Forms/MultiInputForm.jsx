import React from 'react'
import { useState } from 'react'

const MultiInputForm = () => {
    var[user,setUser]=useState({uname:"" ,uemail:"" ,upass:"" ,uage:""});
    var[errors,setErrors]=useState({});

    const validate=()=>{
      let newErrors={};
      if (user.uname===''){
        newErrors.uname="User name feild cannot be empty";
      }
      if(user.uemail===''){
        newErrors.uemail="Email field cannot be blank";
      }

     if(user.upass===""){
        newErrors.upass="Password cannot be blank ";
      } else if(user.upass.length<6){
        newErrors.upass="The length of the password must be greater than 6";
      
      }
      
      
     if(user.uage===''){
        newErrors.uage="age field cannot be blank";
      } else if(user.uage<18){
        newErrors.uage="age must be greater than 18";
      }
    

      return newErrors;
    }
    
    

     var setData=(e)=>{
        var key=e.target.name;
        var val=e.target.value;
        console.log(key+":"+val);
        setUser({...user,[key]:val})
     }
     var handleSubmit=(e)=>{
        e.preventDefault();
        alert("Registration done successfully");
        console.log(user);
        let validated_errors=validate();

        if(Object.keys(validated_errors).length===0){
          setUser({uname:"" ,uemail:"" ,upass:"" ,uage:""});
          setErrors({});
        }else{
          setErrors(validated_errors);
        }

       // setUser({uname:"" ,uemail:"" ,upass:"" , uage:"" });
       console.log(user);
      }

      

  return (
    <div>
        <h4>MultiInput Form</h4>
        <form onSubmit={handleSubmit}>
        <label>User Name</label>
        <input type="text"  name="uname" onChange={setData} value={user.uname}/>
        <p style={{color:'red'}}>{errors.uname}</p>
        <br/>

        <label> User Email</label>
        <input type="email" name="uemail" onChange={setData}  value={user.uemail}/>
        <p style={{color:'red'}}>{errors.uemail}</p>
        <br/>

        <label>User password</label>
        <input type="password" name="upass" onChange={setData} value={user.upass}/>
        <p style={{color:'red'}}>{errors.upass}</p>
        <br/>

        <label>User age</label>
        <input type="number" name="uage" onChange={setData} value={user.uage}/>
        <p style={{color:'red'}}>{errors.uage}</p>
        <br/>

        <button type="submit">Submit</button>
        
      </form>


    </div>
  )
}

export default MultiInputForm
