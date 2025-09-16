import "./App.css";
import { Container } from "react-bootstrap";
import { Route, Routes } from "react-router-dom";
import Store from "./component/Store";
import About from "./component/About";
import Home from "./component/Home";
import NavBar from "./component/NavBar";
import React from "react";
import ShoppingCartProvider from "./context/ShooppingCartContext";

const App = () => {
  return (
    <>
      <ShoppingCartProvider>
        <NavBar />
        <Container className="mb-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Container>
      </ShoppingCartProvider>
    </>
  );
};

export default App;
