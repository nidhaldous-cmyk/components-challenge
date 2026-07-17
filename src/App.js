import './App.css';
import Header from "./Header"
import Post  from './Post';
import SideMenu  from './SideMenu';
import "./Tagbutton.css"

  const showcategory = true ;

function App() {
   const posts = [
    {
      id:1,
      postname:"tarmeez",
      postbody : "programing language", 
    },
    {
      id:2,
      postname:"tarmeez",
      postbody : "programing language"  , 
    },
    {
      id:3,
      postname:"math academy",
      postbody : "math studies "  , 
    },
    {
      id:4,
      postname:"math academy",
      postbody : "math studies "  , 
    },
  
   ]

   const postlist = posts.map((post)=>{
    return <Post key ={post.id} postName={post.postname}
    postBody={post.postbody}
    />;
   });

  return (
    <div className="App">
      <Header/>

<div style={{display:"flex" ,justifyContent:"center"}}>
      {/* post and side container */}
      <div style={{display:"flex",width:"60%"}}>
      
      {/* post container */}
    <div style={{width:"70%"}}>
      {postlist}

    </div>
    {/* side menu  */}
    <div style={{width:"30%"}}>
      
   <AppSideMenu/>
   
  
    </div>
      </div>
     
    </div>
  </div>);
  
}
 function AppSideMenu(){
  if (showcategory === true ){
return <SideMenu/>}
else 
  return null
 }

export default App;