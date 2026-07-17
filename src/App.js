import logo from './logo.svg';
import './App.css';


function App() {
  const tasks = [

   {id:1 ,title: "doing my homework" },
   {id:2 ,title :"reading books"},
    {id:3 ,title : "studying"},
    {id:4 ,title :"cleaning rooms"},
  ]

  const mytaskslist = tasks.map((task)=>{
    return <li style={{background:"green"}} key={task.id}>{task.title}</li>;

  });
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <div>
          <ul>
            {mytaskslist}
          </ul>
        </div>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;