import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

let nextid = 5 ;
function App() {
  const [devicename , setdevicename ] = useState("");
  const [devices , setdevices] = useState([
{id:1,name:"iphone"},
{id:2,name:"samsung"},
{id:3,name:"hwauei"},
  ]);

  const deviceslist = devices.map((device)=>{
    return <li>{device.name} <button onClick= {() =>{
      deleteItem(device.id )}}>delete</button>
      <button style={{marginLeft:"5px"}} onClick={()=>{
        editItem(device.id);
      }}>Edit</button>
      </li>
  })

  function deleteItem(id){
    /*
    const newdevices = devices.filter((device)=>{
      return device.id !== id
      });
      setdevices(newdevices);
    */
  const newdevices = [...devices];
  let selectedindex = 0 ;
  let index = 0
    for (let device of devices){
      if(device.id == id ){
       selectedindex = index ;
      }
      index++;
    }
    newdevices.splice(selectedindex,1);
    setdevices(newdevices);
  }

  function editItem(id){
  let n = prompt("enter the new name ");
  const newdevices = devices.map((device)=>{
   if (device.id == id)
   {
    let newdevice = {...device , name:n}
    return newdevice;
   }
   else{
    return device;
   }
  })
  setdevices(newdevices);
  }

  function addname(){
    // const newdevices = [...devices];
    // newdevices.push(devicename);
    // setdevices(newdevices);
    setdevices([...devices , {id :nextid, name : devicename}]);
    nextid++;
  }

    return (
    <div className="App" style={{paddingTop : "150px" , fontSize:"30px"}}>
      {deviceslist}
      <input type='text' value={devicename} onChange={(event)=>{setdevicename(event.target.value)}}/>
      <button onClick={addname}>Add</button>
    </div>
  );
}

export default App;