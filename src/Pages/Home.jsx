import React, { useState, useEffect } from "react";
import { Product } from "../Components/Product";
import { Spinner } from "../Components/Spinner";
import { Toaster } from "react-hot-toast";

export const Home = () => {
  const apiUrl = "https://fakestoreapi.com/products";
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  async function fetchProductData() {
    setLoading(true);
    try {
      const result = await fetch(apiUrl);
      const output = await result.json();
      setPosts(output);
    } catch (error) {
      console.log("Error fetching data:", error);
      setPosts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <Toaster position="top-right" reverseOrder={false} />
      {loading ? (
        <Spinner />
      ) : posts.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-6">
          {posts.map((post) => (
            <Product key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-40">
          <p className="text-lg text-gray-500">No Data Found</p>
        </div>
      )}
    </div>
  );
};
