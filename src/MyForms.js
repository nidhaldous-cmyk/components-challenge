import { useState } from "react"
export default function MyForm(){

    //   const [nameInput , setNameInput]= useState("");
    //   const [EmailInput , setEmailInput]= useState("");

      const [formInput , setInput] = useState({name:"", email:"" , age:""});
  return (
        <form onSubmit={(event)=> { event.preventDefault(); console.log(formInput)}}>
            <label>Name :</label>
            <input  value={formInput.name} onChange={ (event)=>{
                // const newFormInput = {...formInput} ; 
                //  newFormInput.email = event.target.value ;
                //   setInput(newFormInput); 

                setInput({...formInput ,name: event.target.value}); 
                 }}/>
            <hr/>

            <label>Email :</label>
            <input value={formInput.email} onChange={(event)=>{
                // setInput({email: event.target.value , name:formInput.name ,})
                setInput({...formInput , email:event.target.value});
                
                }}/>
            <hr/>
            <label>Age</label>
            <input value={formInput.age} onChange={(event)=>{
                // setInput({age : event.target.value , email :formInput.email , name:formInput.name})
                setInput({...formInput , age:event.target.value})
                }}/>
             <hr/>
            <button >Submit</button>

        </form>
    )
}