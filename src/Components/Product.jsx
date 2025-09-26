import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../Redux/Slices/CartSlice";
import toast from "react-hot-toast";

export const Product = ({ post }) => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(add(post));
    toast.success("Added To Cart");
  };

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Removed From Cart");
  };

  // Truncate title and description for uniform cards
  const title = post.title.length > 30 ? post.title.substring(0, 30) + "..." : post.title;
  const description =
    post.description.length > 60 ? post.description.substring(0, 60) + "..." : post.description;

  return (
    <div className="border rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition p-4 w-80 bg-white flex flex-col gap-4">
      <div className="h-40 flex justify-center items-center">
        <img
          src={post.image}
          alt={post.title}
          className="max-h-36 object-contain"
        />
      </div>
      <p className="font-semibold text-gray-800">{title}</p>
      <p className="text-sm text-gray-500">{description}</p>
      <p className="text-lg font-bold text-green-600">${post.price}</p>

      {items.some((p) => p.id === post.id) ? (
        <button
          onClick={removeFromCart}
          className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
        >
          Remove Item
        </button>
      ) : (
        <button
          onClick={addToCart}
          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Add To Cart
        </button>
      )}
    </div>
  );
};
