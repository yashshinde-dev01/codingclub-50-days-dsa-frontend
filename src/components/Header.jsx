import { Code2, Moon, Sun } from "lucide-react";
export default function Header({ dark, onTheme, navigate }) {
  return (
    <header className="header">
      <button className="brand" onClick={() => navigate("home")}>
        <span className="logo">
          <Code2 />
        </span>
        <span>
          Coding<span className="blue">Club</span>
          <small>CODE TO EVOLVE</small>
        </span>
      </button>
      <nav>
        <button onClick={() => navigate("home")}>Home</button>
        <button onClick={() => navigate("roadmap")}>Roadmap</button>
        <button onClick={() => navigate("progress")}>Progress</button>
        <button className="theme" onClick={onTheme}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </nav>
    </header>
  );
}
