import logo from './logo.svg';
import './App.css';
import Header from "./Header"
import Post  from './Post';
import SideMenu  from './SideMenu';
import "./Tagbutton.css"

  const showcategory = true ;

function App() {
  return (
    <div className="App">
      <Header/>

<div style={{display:"flex" ,justifyContent:"center"}}>
      {/* post and side container */}
      <div style={{display:"flex",width:"60%"}}>
      
      {/* post container */}
    <div style={{width:"70%"}}>
      <Post postName="tarmeez" postBody="programing language "/>
      <Post postName="" postBody="programing language "/>
      <Post postName="karim academy " postBody="programing language + ui ux design  "/>
      <Post postName="english academy " postBody="english language"/>
      <Post postName="tarmeez" postBody=" "/>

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
  if (showcategory == true ){
return <SideMenu/>}
else 
  return null
 }

export default App;
