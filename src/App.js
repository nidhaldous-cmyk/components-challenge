import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

let nextid = 5 ;
function App() {
  const [count , setCount] = useState(0);
    return (
      <div className='App'>
        <h1>The count is : {count}</h1>
        <button onClick={handlePlus}>+</button>
      </div>
    ); 
  function handlePlus(){
    setCount((c)=>{
      return  c+ 1;
    });
    setCount((c)=>{
      return  c+ 1;
    });
    
  }
}

export default App;