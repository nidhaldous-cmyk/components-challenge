import "./Tagbutton.css"
export default function Tagbutton({title , children}){
       if (title == null || title ==""){
       return null ;}
    return (
        <div>
        {title == null || title == "" ?   (<div></div>) :( <button className="tagbutton">
            {title}
            {children}
        </button>)}
        
   </div>  )
   
}