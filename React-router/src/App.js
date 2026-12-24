import logo from "./logo.svg";
import "./App.css";
import Layout from "./Layout";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import PageNotFound from "./components/PageNotFound";
import Book from "./components/Book";
import Mobile from "./components/Mobile";
import EditTask from "./components/EditTask";
import Login from "./components/Login";
import PrivateRoute from "./components/PrivateRoute";
import { useState } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticate] = useState(false);
  return (
    <div className="App">
      <Layout />
      <Routes>
        <Route element={<PrivateRoute auth={isAuthenticated} />}>
          <Route path="home" Component={Home} />
          <Route path="about" Component={About} />
          <Route path="prod" Component={Product}>
            <Route path="book" Component={Book} />
            <Route path="mobile" Component={Mobile} />
          </Route>
          <Route path="myTask/:name/:email" Component={EditTask} />
        </Route>
        <Route
          path="login"
          element={<Login isAuthenticated={setIsAuthenticate} />}
        />
        <Route path="*" Component={PageNotFound} />
      </Routes>
    </div>
  );
}

export default App;
