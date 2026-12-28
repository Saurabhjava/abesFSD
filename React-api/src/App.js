import logo from "./logo.svg";
import "./App.css";
import Post from "./components/Post";
import Employee from "./components/Employee";
import AddEmployee from "./components/AddEmployee";

function App() {
  return (
    <div className="App">
      <h1>CRUD Operation Demo</h1>
      <AddEmployee />
    </div>
  );
}

export default App;
