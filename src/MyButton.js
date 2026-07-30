
import {useState} from "react";
    
let name = "ahmed";

export default function MyButton(){
   const state = useState("ahmed")
   const value = state[0];
   const setValue = state[1];

function buttonClicked(){
    if(value == "ahmed"){
  setValue("ninp")}
  else{
    setValue("ahmed")
  }

    
}

    return(
        <div>
            <button onClick={buttonClicked}>click me</button>
    <h1 id="name">{value}</h1></div>
    )
}

function buttonClicked(changedname){
  
    
}