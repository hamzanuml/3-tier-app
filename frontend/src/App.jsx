import { useState } from "react";

function App() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [msg,setMsg] = useState("");

  const saveData = async () => {

    const res = await fetch("http://localhost:5000/save",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({name,email})
    });

    const data = await res.json();

    setMsg(data.message);
  };

  return (
    <div style={{padding:"40px"}}>

      <h2>Simple 3 Tier App</h2>

      <input
      placeholder="Name"
      onChange={(e)=>setName(e.target.value)}
      />

      <br/><br/>

      <input
      placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)}
      />

      <br/><br/>

      <button onClick={saveData}>Save</button>

      <p>{msg}</p>

    </div>
  );
}

export default App;