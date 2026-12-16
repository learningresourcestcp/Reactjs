import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");

  const [list,setList]=useState([]);

  function handleSubmit() {
    if (!name) {
      return console.log("please inter something value");
    }

    setList([...list,name]);
    // console.log("Input data getted");
    // console.log(name);
    setName("");
  }

  return (
    <div className="vh-100 w-100">
      <div className="h-25 w-25 mx-auto">
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => {
            // console.log(e.target.value);
            setName(e.target.value);
          }}
        />

        <button onClick={handleSubmit}>Submit</button>


      </div>
      <ul className="d-flex gap-2 flex-column justify-content-center w-100">
      {list.map((todo)=>(

          <li className="border w-25 d-flex justify-content-between ">
          <span>{todo}</span>
          <span>
          <span>✒</span>
          <span>❌</span>
          </span>
          </li>
      ))}
      </ul>
    </div>
  );
}
