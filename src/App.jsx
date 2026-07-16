import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="app">

      <Navbar />

      <Hero />

      <footer className="attribution">
        Challenge by{" "}
        <a
          href="https://crio.do"
          target="_blank"
          rel="noreferrer"
        >
          Crio.do
        </a>
        . Coded by{" "}
        <a
          href="https://www.github.com/Ajay913954"
          target="_blank"
          rel="noreferrer"
        >
          Ajay Gupta
        </a>
        .
      </footer>

    </div>
  );
}

export default App;