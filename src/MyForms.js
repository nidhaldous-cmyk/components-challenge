import { useState } from "react"
export default function MyForm(){

    //   const [nameInput , setNameInput]= useState("");
    //   const [EmailInput , setEmailInput]= useState("");

      const [formInput , setInput] = useState({name:"", email:"" , age:"" ,general:"",isstudent:false ,country:"" ,status:""});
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
             <label>are you student</label>
             <input type="checkbox" checked={formInput.isstudent} onChange={(event)=>{
                if(event.target.value == "on") 
                setInput({...formInput, isstudent: true})
                else{
                setInput({...formInput, isstudent: false})
           
                }
             }}/>
             <hr/>
             <select value={formInput.country} onChange={(event)=>{
                setInput({...formInput , country:event.target.value})
             }}>
                <option>KSA</option>
                <option>DZA</option>
                <option>SYR</option>
             </select>
             <hr/>
             <div>
             <input value="student" type="radio" name="status" checked={formInput.status == "student"} onChange={(event)=>{
                setInput({...formInput , status : event.target.value})
             }}/>
             student
             <input value="teacher" type="radio" name="status" checked={formInput.status == "teacher"} onChange={(event)=>{
                setInput({...formInput , status : event.target.value})
             }}/>
             teacher
            
             </div>
             <hr/>
             <label>general info</label>
             <textarea style={{resize:"none",height:"15px"}}
             value={formInput.general}
             onChange={(event)=>{
                setInput({...formInput,general:event.target.value});
             }}/> 
               
             <br/>
             <br/>
            <button >Submit</button>

        </form>
    )
}