    let name = "ahmed";

export default function MyButton(){
    return(
        <div>
            <button onClick={buttonClicked}>click me</button>
    <h1 id="name">{name}</h1></div>
    )
}

function buttonClicked(changedname){
    changedname = prompt ("enter name ");
    document.getElementById("name").innerHTML = changedname ;
    
}