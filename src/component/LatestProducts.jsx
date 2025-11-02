import React, { use } from "react";
import Products from "./Products";

const LatestProducts = ({ latestProductsPromise }) => {
  const products = use(latestProductsPromise);
  console.log(products);
  return (
    <div>
      <h1 className="text-5xl font-bold text-center mt-10 mb-6">
        Recent <span className="text-primary">Products</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 w-11/12 md:w-10/12 mx-auto">
        {products.map((i) => (
          <Products i={i}></Products>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
