import "./FormsStyles.css";
export default function Modal({isVisible ,errorMsg = null}){
    if(isVisible){
    return(
        <div id="Modal">
            <div id="modal-content">
                {/* <h1>Thr form has been submited successfully</h1> */}
                <h1 style={{color:errorMsg ?  "red" :"green"}}> {errorMsg != null ? errorMsg : "Thr form has been submited successfully"}</h1>

            </div>
        </div>
    )
    }
    else{
        return<></>
    }
}
