import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  // const counter = 0;

  const [counter,setCounter]=useState(0);

  function increment (){
    // counter = counter+1

    setCounter(counter+1);
    

  }

  return (
    <div className="App">
      <h1>Counter: {counter}</h1>

      <button onClick={increment} >Increment</button>
      <button onClick={increment} >Decrement</button>

      {/*
        increase 5 in counter 
        increase 100 in counter 
        Decrease 100 in counter 
        Decrease 5 in counter 
        */}
    </div>
  );
}

export default App;
