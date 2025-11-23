import React from "react";
import "./App.css";


import ClickMe from "./components/ClickMe";
import ToggleClick from "./components/ToggleClick";
import ButtonsApp from "./components/ButtonsApp";
import Counter from "./components/Counter";
import DisplayTab from "./components/DisplayTab";


import AuthForm from "./components/AuthForm";


import AddDivs from "./components/AddDivs";

function App() {
 const tab1 = ["hello", "world", "from", "react"];
    const tab2 = ["welcome", "to", "the", "universe"];

  
  return (
    <div className="container">
      <h1>Lab 5 – ReactJS </h1>

      {}
      <div className="card">
        <h2>Exercise 1</h2>
        <h3>1. ClickMe Component</h3>
        <ClickMe />

        <h3>2. ToggleClick Component</h3>
        <ToggleClick />

        <h3>3. ButtonsApp Component</h3>
        <ButtonsApp />

        <h3>4. Counter Component</h3>
        <Counter />
      </div>

     
      {}   
      
                  <div className="card">
        <h2>Exercise 2</h2>

            <DisplayTab initialTab={tab1} />
            <DisplayTab initialTab={tab2} /> </div>

      {}
      <div className="card">
        <h2>Exercise 3</h2>
        <AuthForm />
      </div>

      {}
      <div className="card">
        <h2>Exercise 4</h2>
        <AddDivs />
      </div>
    </div>
  );
}

export default App;
