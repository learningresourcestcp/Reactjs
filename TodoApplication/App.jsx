import { useEffect, useState } from "react";
import "./App.css";

// import bootstrap from 'bootstrap';

function App() {
  const [counter, setCounter] = useState(0);
  const [c2, setC2] = useState(0);

  // useEffect(() => {
  //   console.log("The Components is updated & useEffect Runs",counter);
  // });
  // useEffect(() => {
  //   console.log("The Components is updated & useEffect Runs",counter);
  // },[]);
  useEffect(() => {
    console.log("The Components is updated & useEffect Runs", counter);

    return () => {
      console.log("the count ", counter, " is removed");
    };
  }, [counter]);

  // function heroSection(){

  //   return (
  //     <div>
  //      <h1>
  //      hello tcp india
  //      </h1>
  //      <p></p>

  //     </div>
  //   )

  // }

  const [name, setName] = useState("");

  // let todos = localStorage.getItem("todos");
  let todos = JSON.parse(localStorage.getItem("todos"));
  console.log(typeof todos);

  const [list, setList] = useState(todos ? todos : []);

  const [updateTodo, setUpdateTodo] = useState(null);

  useEffect(() => {
    // console.log("list updated");

    if (list.length !== 0) {
      // localStorage.setItem("todos", list);

      localStorage.setItem("todos", JSON.stringify(list));
      // localStorage.setItem()
    }
  }, [list]);

  function handleSubmit() {
    if (!name) {
      return console.log("please inter something value");
    }

    if (updateTodo === null) {

      setList([...list, name]);

    } else {
      let todosCopy = [...list];

      // console.log("update the todo", todosCopy[ind]);
      todosCopy[updateTodo] = name;
      // todoCopy[4]= "Update Done!!"

      setList(todosCopy);

      setUpdateTodo(null);

    }

    // console.log("Input data getted");
    // console.log(name);

    setName("");
  }

  function handleDelete(todo) {
    // console.log("delete clicked");
    console.log(todo);

    let filteredTodos = list.filter((t) => t !== todo);
    // console.log(filteredTodos);

    setList(filteredTodos);
  }

  function handleUpdate(ind) {
    console.log("current Todos::", list);

    let todosCopy = list;

    // console.log("update the todo", list[ind]);
    console.log("update the todo", todosCopy[ind]);
    // list[ind]="testing upadte"
    // todosCopy[ind] = "testing todos";
    todosCopy[ind] = name;

    console.log(todosCopy);

    // setList(todosCopy);
  }

  return (
    <>
      <div>
        <h1 className="">this is vite+react</h1>
      </div>
      <div>
        <button className="counter">click</button>
        <button
          className="counter"
          onClick={() => {
            setCounter(counter + 1);
          }}
        >
          Click {counter} times
        </button>
        <button
          className="counter"
          onClick={() => {
            setC2(c2 + 1);
          }}
        >
          Click {c2} times
        </button>
        // TODO APPLICATION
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

            <button className="btn btn-primary btn-sm" onClick={handleSubmit}>
              Submit
            </button>
          </div>
          <ul className="d-flex gap-2 flex-column justify-content-center w-100">
            {list.map((todo, index) => (
              <li
                key={todo}
                className="border w-25 d-flex justify-content-between "
              >
                <span>{todo}</span>
                <span className="d-flex gap-3 ">
                  <span
                    onClick={() => {
                      setName(todo);
                      // handleUpdate(index);
                      setUpdateTodo(index); // create a state named todoIndex
                      // console.log("update todo from this index==>",updateTodo);
                    }}
                  >
                    ✒
                  </span>
                  <span
                    onClick={() => {
                      handleDelete(todo);
                    }}
                  >
                    ❌
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
