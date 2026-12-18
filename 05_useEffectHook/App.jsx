import { useEffect, useState } from "react";
import "./App.css";

// import bootstrap from 'bootstrap';

function App() {
  const [counter, setCounter] = useState(0);
  const [c2,setC2]=useState(0);

  // useEffect(() => {
  //   console.log("The Components is updated & useEffect Runs",counter);
  // });
  // useEffect(() => {
  //   console.log("The Components is updated & useEffect Runs",counter);
  // },[]);
  useEffect(() => {
    console.log("The Components is updated & useEffect Runs",counter);

    return ()=>{
      console.log("the count ",counter," is removed");  

    }

  },[counter]);

  function heroSection(){

    return (
      <div>
       <h1>
       hello tcp india
       </h1>
       <p></p>

      </div>
    )


  }
  return (
    <>
      <div>
        <h1 className="">this is vite+react</h1>
      </div>
      <div>
      <button className="counter">click</button>
        <button className="counter" onClick={() => {setCounter(counter+1)}}>
          Click {counter} times
        </button>
        <button className="counter" onClick={() => {setC2(c2+1)}}>
          Click {c2} times
        </button>
      </div>
    </>
  );
}

export default App;
