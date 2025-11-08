import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditProducts = () => {
  const [products, setproducts] = useContext(ProductContext);

  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setproduct] = useState({
    image: "",
    title: "",
    category: "",
    price: "",
    description: "",
  });

  const changeHandler = (e) => {
    console.log(e.target.name, e.target.value);
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    setproduct(products.filter((p) => p.id == id)[0]);
  }, [id]);

  console.log(product);

  const formSubmitHandler = (e) => {
    e.preventDefault();

    // Check the lengths of appropriate fields before submitting
    if (
      product.image.trim().length < 5 ||
      product.title.trim().length < 5 ||
      product.category.trim().length < 5 ||
      product.price.length < 1 ||
      product.description.trim().length < 10
    ) {
      alert("Please fill the given fields correctly.");
      return;
    }
    // Find the index of the product to update
    const pi = products.findIndex((p) => p.id == id);
    if (pi === -1) {
      alert("Product not found.");
      return;
    }
    // Merge the previous product's id with updated fields
    const updatedProduct = { ...products[pi], ...product, id: products[pi].id };
    const copyData = [...products];
    copyData[pi] = updatedProduct;

    console.log(copyData);

    setproducts(copyData);
    localStorage.setItem("products", JSON.stringify(copyData));
    toast.success("Product Edit Successfully")
    navigate(-1);
  };
  return (
    <form
      onSubmit={formSubmitHandler}
      className="p-[5%] flex flex-col items-center justify-center gap-3"
    >
      <h1 className=" w-1/2 text-5xl font-medium mb-4">Edit products</h1>
      <input
        type="url"
        placeholder="image link"
        name="image"
        className="p-3 border w-1/2 text-xl rounded-md "
        onChange={changeHandler}
        value={products && product.image}
      />
      <input
        type="text"
        placeholder="title"
        className="p-3 border w-1/2 text-xl rounded-md "
        name="title"
        onChange={changeHandler}
        value={products && product.title}
      />
      <div className="w-1/2 flex justify-between">
        <input
          type="text"
          placeholder="category"
          className="p-3 border w-[49%] text-xl rounded-md "
          name="category"
          onChange={changeHandler}
          value={products && product.category}
        />
        <input
          type="number"
          placeholder="price"
          className="p-3 border w-[49%] text-xl rounded-md "
          name="price"
          onChange={changeHandler}
          value={products && product.price}
        />
      </div>

      <textarea
        placeholder="Enter product description here"
        rows="10"
        className="p-3 border w-1/2 text-xl rounded-md "
        name="description"
        onChange={changeHandler}
        value={products && product.description}
      ></textarea>
      <div className="w-1/2">
        <button className="py-3 px-8 border border-blue-300 rounded-md hover:bg-blue-500 hover:text-white text-blue-600 text-lg">
          {" "}
          Edit product
        </button>
      </div>
    </form>
  );
};

export default EditProducts;
