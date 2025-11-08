import React, { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../utils/Context";

const Nav = () => {
  const [products] = useContext(ProductContext);

  const distinct_category = useMemo(() => {
    if (!products) return [];
    const categories = products.reduce((acc, cv) => [...acc, cv.category], []);
    return [...new Set(categories)];
  }, [products]);

  // console.log(distinct_category);

  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()}, ${(
      Math.random() * 255
    ).toFixed()}, ${(Math.random() * 255).toFixed()}, 0.5)`;
  };

  // console.log(color);

  return (
    <nav className="w-[16%] bg-zinc-100 h-full pt-10 px-5 flex flex-col items-start">
      <Link
        to="/add_products"
        className="py-3 px-8 border border-blue-300 rounded-md hover:bg-blue-500 hover:text-white text-blue-600 text-lg"
      >
        Add new product
      </Link>
      <h1 className="text-3xl font-medium my-8">Category List</h1>
      <div className="w-full pt-3">
        {distinct_category.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${c}`}
            className=" flex items-center gap-2 mb-4 text-xl font-medium capitalize"
          >
            <span
              style={{ backgroundColor: color() }}
              className="w-5 h-5  inline-block rounded-full"
            ></span>
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
