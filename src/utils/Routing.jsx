import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import Details from "../components/Details";
import AddNewProduct from "../components/AddNewProduct";
import EditProducts from "../components/EditProducts";

const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/add_products" element={<AddNewProduct />} />
        <Route path="/edit_products/:id" element={<EditProducts />} />
      </Routes>
    </>
  );
};

export default Routing;
