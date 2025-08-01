import React from "react";
import Home from "./Screens/Home.jsx";
import { Routes, Route } from "react-router-dom";
import { CreateUser } from "./Screens/CreateUser.jsx";
import { EditUser } from "./Screens/EditUser.jsx";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/createUser" element={<CreateUser />} />
        <Route path="/editUser/:id" element={<EditUser />} />
      </Routes>
    </>
  )
}

export default App
