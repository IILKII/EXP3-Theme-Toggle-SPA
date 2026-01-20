import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);

  // Apply theme to full page
  useEffect(() => {
    document.body.className = dark ? "dark-body" : "light-body";
  }, [dark]);

  return (
    <div className="app-card">
      <h2>🌗 Theme Toggle SPA</h2>

      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default App;
