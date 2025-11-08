import React from "react";
import Routing from "./utils/Routing";
import { Link, useLocation } from "react-router-dom";

const App = () => {
  const { search, pathname } = useLocation();

  return (
    <div className="">
      {(pathname != "/" || search.length > 0) && (
        <Link
          to="/"
          className="absolute left-[18%] top-8 text-lg border px-3 rounded hover:bg-black hover:text-white"
        >
          Home
        </Link>
      )}
      <Routing />
    </div>
  );
};

export default App;
