import { useState } from "react"

export default function Form(){

    const [name,setName]=useState('');

    function handleSubmit(){

        if(!name){
            return console.log('please inter something value');            
        }

        console.log("Input data getted");
        console.log(name);

    } 

    return(
        <div>
        
        <input type="text" name="name" value={name} onChange={(e)=>{
            // console.log(e.target.value);
            setName(e.target.value);
        }} />

        <button onClick={handleSubmit}>Submit</button>

        </div>
    )
}