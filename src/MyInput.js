import { useState } from "react"

export default function MyInput(){
     const [myInputvalue , setMyInputvalue] = useState("");
     function hundleInputchange(event){
setMyInputvalue(event.target.value) ;
}
    return(
        <div>
            <label>
                your name is : <input value={myInputvalue} onChange={hundleInputchange}/> 
            </label>
        </div>
    )
}


