import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="container">
        <h1 className="app-title">📝 Redux ToDo App</h1>
        <p className="app-subtitle">Manage your tasks efficiently</p>

        <AddTask />
        <ListTask />

        <footer className="app-footer">Built with React & Redux</footer>
      </div>
    </div>
  );
}

export default App;
