import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import axios from "../utils/axios";
import { ProductContext } from "../utils/Context";
import { toast } from "react-toastify";

const Details = () => {
  const [products, setproducts] = useContext(ProductContext);
  const navigate = useNavigate();
  const [product, setproduct] = useState(null);
  const { id } = useParams();
  // const getsingleproduct = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);
  //     setproduct(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    // getsingleproduct();

    if (!product) {
      setproduct(products.filter((p) => p.id == id)[0]);
    }
  }, [id]);

  const productDeleteHandler = (id) => {
    const filteredproducts = products.filter((p) => p.id !== id);
    setproducts(filteredproducts);
    localStorage.setItem("products", JSON.stringify(filteredproducts));
    toast.error("Product Delete Successfully")

    navigate("/");
  };

  return (
    <>
      {product ? (
        <div className="w-[70%] h-screen py-[12%] px-[8%] m-auto ">
          <div className="flex gap-4">
            <div className="w-[35%] p-5 h-[33vh] border hover:scale-105 transition-all">
              <img
                className="w-full h-full object-contain"
                src={product.image}
                alt="product"
              />
            </div>
            <div className="w-1/2  p-5">
              <h2 className="text-2xl font-medium">{product.title}</h2>
              <p className="text-zinc-500 my-3">{product.category}</p>
              <p className="text-red-600 text-lg mb-3">$ {product.price}</p>
              <p>{product.description}</p>
              <div className="mt-6">
                <Link
                  to={`/edit_products/${product.id}`}
                  className="py-2 px-6 rounded-md border border-blue-300 hover:bg-blue-500 hover:text-white cursor-pointer"
                >
                  Edit
                </Link>
                <button
                  onClick={() => productDeleteHandler(id)}
                  className="py-2 px-6 rounded-md border border-red-300 hover:bg-red-500 hover:text-white cursor-pointer ml-4"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </>
  );
};

export default Details;
