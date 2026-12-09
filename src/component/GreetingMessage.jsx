import { useState } from "react";


function GreetingMessage() {

  const [greetingText, setGreetingText] = useState("Greeting Message");

  return (
    <div className="App">
   
      <div className="greeting-container">
        {greetingText}
      </div>

  
      <div className="buttons">
        <button onClick={() => setGreetingText("สวัสดี")}>สวัสดี!</button>
        <button onClick={() => setGreetingText("Hi!")}>Hi!</button>
        <button onClick={() => setGreetingText("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default GreetingMessage;
