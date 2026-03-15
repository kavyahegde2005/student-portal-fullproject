import logo from './logo.svg';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import Welcome from './components/Welcome';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddStudent from './components/Add_student';
import Navbar from './components/Navbar';
import ViewStudents from './components/View_students';
import { useState } from 'react';

function App() {


  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "white";
    }
    else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }


  return (
    <BrowserRouter>
      <Navbar title="Academix" mode={mode} toggleMode={toggleMode} />

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<AddStudent />} />
        <Route path="/students" element={<ViewStudents />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
