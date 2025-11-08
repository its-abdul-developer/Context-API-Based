import React, { useContext, useState } from "react";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddNewProduct = () => {
  const [products, setproducts] = useContext(ProductContext);

  const navigate = useNavigate();

  const [image, setimage] = useState("");
  const [title, settitle] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");

  const formSubmitHandler = (e) => {
    e.preventDefault();

    const product = {
      id: nanoid(),
      image,
      title,
      category,
      price,
      description,
    };

    // Check the lengths of appropriate fields before submitting
    if (
      image.trim().length < 5 ||
      title.trim().length < 5 ||
      category.trim().length < 5 ||
      price.trim().length < 1 ||
      description.trim().length < 10
    ) {
      alert("Please fill the given fields correctly.");
      return;
    }

    setproducts([...products, product]);
    localStorage.setItem("products", JSON.stringify([...products, product]));
    navigate("/");

    toast.success("Product Add Successfully")
  };

  return (
    <form
      onSubmit={formSubmitHandler}
      className="p-[5%] flex flex-col items-center justify-center gap-3"
    >
      <h1 className=" w-1/2 text-5xl font-medium mb-4">Add new products</h1>
      <input
        type="url"
        placeholder="image link"
        className="p-3 border w-1/2 text-xl rounded-md "
        onChange={(e) => setimage(e.target.value)}
        value={image}
      />
      <input
        type="text"
        placeholder="title"
        className="p-3 border w-1/2 text-xl rounded-md "
        onChange={(e) => settitle(e.target.value)}
        value={title}
      />
      <div className="w-1/2 flex justify-between">
        <input
          type="text"
          placeholder="category"
          className="p-3 border w-[49%] text-xl rounded-md "
          onChange={(e) => setcategory(e.target.value)}
          value={category}
        />
        <input
          type="number"
          placeholder="price"
          className="p-3 border w-[49%] text-xl rounded-md "
          onChange={(e) => setprice(e.target.value)}
          value={price}
        />
      </div>

      <textarea
        placeholder="Enter product description here"
        rows="10"
        className="p-3 border w-1/2 text-xl rounded-md "
        onChange={(e) => setdescription(e.target.value)}
        value={description}
      ></textarea>
      <div className="w-1/2">
        <button className="py-3 px-8 border border-blue-300 rounded-md hover:bg-blue-500 hover:text-white text-blue-600 text-lg">
          {" "}
          Add product
        </button>
      </div>
    </form>
  );
};

export default AddNewProduct;
