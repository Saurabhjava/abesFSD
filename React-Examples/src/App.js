import "./App.css";
import Clock from "./components/Clock";
import EmployeeForm from "./components/EmployeeForm";
import Parent from "./components/Parent";
import StateDemo from "./components/StateDemo";
import StateDemoWithClass from "./components/StateDemoWithClass";
import Timer from "./components/Timer";
import UseRefDemo from "./components/UseRefDemo";
import { productData } from "./data";
import EventDemo from "./EventDemo";
import Product from "./Product";

function App() {
  return (
    <div>
      <h1 className="txtStyle">APP Component</h1>
      {/* {productData.map((p, index) => (
        <Product
          pname={p.pname}
          price={p.price}
          soldBy={p.soldBy}
          inStock={p.inStock}
          key={index}
        />
      ))} */}
      <EmployeeForm />
    </div>
  );
}

export default App;
