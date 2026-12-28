import logo from "./logo.svg";
import "./App.css";
import Post from "./components/Post";
import Employee from "./components/Employee";

function App() {
  return (
    <div className="App">
      <h1>CRUD Operation Demo</h1>
      <Employee />
    </div>
  );
}

export default App;
