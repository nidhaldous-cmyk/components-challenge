import { isVisible } from "@testing-library/user-event/dist/utils";
import "./FormsStyles.css"
import Modal from "./Modal"
import { useState } from "react"
export default function LoanForm(){
    const [errorMsg , setErrorMsg] = useState(null);
    const [showModal , setShowModal] = useState(false) ;
    const [loanInputs , setLoanInputs] = useState({
        name : "",
        phoneNumber : "",
        age : "",
        isemployee : false ,
        salaryRange : ""


    })
    
    function handleBtn(event){
        
     event.preventDefault();
     setErrorMsg(null)
     if ( loanInputs.age < 18 || loanInputs.age > 100 ){
        setErrorMsg("the age is not allowed ");
     }
       
     else if (loanInputs.phoneNumber.length > 10 || loanInputs.phoneNumber.length<9 ){
        setErrorMsg("phone number must be 10 or 9 for fax");
     }
     setShowModal(true);
    }

    function handleDiv(){
     if(showModal){
        setShowModal(false);
     }

    }

    //////////////
    let btnclass ="";
     if(loanInputs.name=="" || loanInputs.phoneNumber=="" ||loanInputs.age=="" || loanInputs.isemployee =="" || loanInputs.salaryRange =="" ){
        btnclass = "disabled";
     }
     else{
        btnclass ="";
     }



    return (
        <div onClick={handleDiv} className="flex" style={{flexDirection:"column"}}>
            <form className="flex" style={{flexDirection:"column"}} id="loan-form">
                <h1>Requesting a loan</h1>
                <hr></hr>
                <label>Name:</label>
                <input value={loanInputs.name} onChange={(event)=>{
                    setLoanInputs({...loanInputs , name:event.target.value})
                }}/>
                <label>Phone Number</label>
                <input value={loanInputs.phoneNumber} onChange={(event)=>{
                    setLoanInputs({...loanInputs , phoneNumber : event.target.value})
                }}/>
                <label>Age:</label>
                <input value={loanInputs.age} onChange={(event)=>{
                    setLoanInputs({...loanInputs , age:event.target.value })
                }}/>
                <label style={{marginTop:"30px"}}>Are an employe</label>
                <input type="checkbox" value={loanInputs.isemployee} onChange={(event)=>{
                    setLoanInputs({...loanInputs ,isemployee:event.target.checked})
                }}/>
                <label>Salary:</label>
                <select value={loanInputs.salaryRange} onChange={(event)=>{
                    setLoanInputs({...loanInputs , salaryRange:event.target.value})
                }}>
                    <option>less than 500$</option>
                    <option>between 500$ and 2000$</option>
                    <option>above 2000$</option>
                </select>
                <button  className={btnclass} onClick={handleBtn} disabled={loanInputs.name=="" || loanInputs.phoneNumber=="" ||loanInputs.age=="" || loanInputs.isemployee =="" || loanInputs.salaryRange =="" } id="submit-loan-form" type="submit">submit</button>
                
            </form>
            <br></br>
            <br></br>
            { <Modal errorMsg={errorMsg} isVisible={showModal}/>}
        </div>
    )
}