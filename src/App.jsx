import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("")
  const handleButton = (message) => {
    setGreeting(message)
  }

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <div className="buttons">
        <button onClick={() => handleButton("สวัสดี!")}>สวัสดี!</button>
        <button onClick={() => handleButton("Hi!")}>Hi!</button>
        <button onClick={() => handleButton("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
