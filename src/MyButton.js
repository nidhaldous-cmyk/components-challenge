
import {useState} from "react";
    
let name = "ahmed";

export default function MyButton(){
   console.log(useState("ahmed"));
    return(
        <div>
            <button onClick={buttonClicked}>click me</button>
    <h1 id="name">{name}</h1></div>
    )
}

function buttonClicked(changedname){
  
    
}