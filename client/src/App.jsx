import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/hello")
      .then((response) => response.json())
      .then((json) => setMessage(json.message));
  }, []);

  return <h1>{message}</h1>;
}

export default App;
