import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context"
import Loading from "../components/Loading";
import axios from "../utils/axios";

const Home = () => {
  const [products] = useContext(ProductContext);

  const { search } = useLocation();
  // console.log(search);

  const category = decodeURIComponent(search.split("=")[1]);
  // console.log(category);

  const [filteredproducts, setfilteredproducts] = useState(null);
  const getproductscategory = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      setfilteredproducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!filteredproducts || category == "undefined")
      setfilteredproducts(products);
    if (category != "undefined") 
      
      // getproductscategory();
setfilteredproducts(products.filter((p)=> p.category == category))

  }, [category, products]);
  // console.log(products);

  return (
    <div className=" w-full h-screen flex gap-10 ">
      <Nav />

      {filteredproducts ? (
        <div className="w-[85%] pt-20 flex flex-wrap gap-10 overflow-x-hidden overflow-y-auto">
          {filteredproducts.map((p, i) => (
            <Link
              key={i}
              to={`/details/${p.id}`}
              className="w-[22%] h-[38vh]  shadow-lime-300 p-5 border"
            >
              <div className="w-full h-[80%] hover:scale-110 transition-all">
                <img
                  className="w-full h-full object-contain"
                  src={p.image}
                  alt=""
                />
              </div>
              <p className="mt-3 ">{p.title}</p>
            </Link>
          ))}
        </div>
      ) : (
        <Loading />
      )}
    </div>
  );
};

export default Home;
