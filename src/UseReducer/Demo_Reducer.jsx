import { useReducer } from "react";


function Demo_Reducer(){
     var initialState=0;

     const reducer=(state,action)=>{
        switch(action.type){
            case "increment" : return state+1;
            case "decrement" : return state-1;
            case "multiply" : return state*2;
            default: return state;
            
            
        }
     }

     var[state,dispatch]=useReducer(reducer,initialState);
     return (<>

     <h4>Current Value :{state}</h4>
     <button onClick={()=>dispatch({type:"increment"})} style={{marginRight:"20px"}}>+</button>
     <button onClick={()=>dispatch({type:"decrement"})} style={{marginRight:"20px"}}>-</button>
     <button onClick={()=>dispatch({type:"multiply"})} style={{marginRight:"20px"}}>*</button>
     </>)
}

export default Demo_Reducer