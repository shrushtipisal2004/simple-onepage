// src/App.js

import React, { useState } from "react";
import "./App.css";

function App() {
  //  state  message "Hello World!" 
  const [message, setMessage] = useState("Hello World!");

  return (
    <div className="app-container">
      <h1>{message}</h1>

      {/* Button वर क्लिक केल्यावर message बदलेल */}
      <button onClick={() => setMessage("Welcome To React Java")}>
        Click Me
      </button>
     
      <button onClick={() => setMessage("thank you")}>
        click me
        </button>
    </div>
  );
}

export default App;
