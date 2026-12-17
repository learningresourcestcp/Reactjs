import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("The Components is updated & useEffect Runs",counter);
  });

  return (
    <>
      <div>
        <h1>this is vite+react</h1>
      </div>
      <div>
      <button className="counter">click</button>
        <button className="counter" onClick={() => {setCounter(counter+1)}}>
          Click {counter} times
        </button>
      </div>
    </>
  );
}

export default App;
