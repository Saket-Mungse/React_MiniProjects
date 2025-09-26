import React from "react";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { remove } from "../Redux/Slices/CartSlice";

export const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.error("Removed From Cart");
  };

  return (
    <div className="flex flex-col md:flex-row border rounded-xl shadow-md p-4 gap-4 bg-white hover:shadow-xl transition transform hover:scale-105">
      <img
        src={item.image}
        alt={item.title}
        className="w-full md:w-32 h-32 object-contain"
      />
      <div className="flex flex-col justify-between w-full">
        <h1 className="font-semibold text-gray-800 line-clamp-1">
          {item.title}
        </h1>
        <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center mt-2">
          <p className="text-lg font-bold text-green-600">${item.price}</p>
          <button
            onClick={removeFromCart}
            className="text-red-500 hover:text-red-700 text-xl transition"
          >
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};
