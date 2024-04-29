import React, { useEffect } from "react";
import "./App.css";
import "./components/modules/Mybook";
import MyBook from "./components/modules/Mybook";

const App = () => {
  return (
    <div className="app">
      {/* <h1 style={{ textAlign: "center" }}>WELCOME to INNERWHEEL</h1> */}
      <MyBook></MyBook>
    </div>
  );
};

export default App;
