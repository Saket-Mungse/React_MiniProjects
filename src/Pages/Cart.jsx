import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CartItem } from "../Components/CartItem";

export const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(items.reduce((acc, curr) => acc + curr.price, 0));
  }, [items]);

  return items.length > 0 ? (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, index) => (
          <CartItem key={item.id} item={item} itemIndex={index} />
        ))}
      </div>
      <div className="mt-6 text-xl font-bold text-gray-800">
        Total Amount:{" "}
        <span className="text-green-600">${totalAmount.toFixed(2)}</span>
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-3xl font-bold mb-4 text-gray-700">Cart Empty</h1>
      <Link to="/">
        <button className="bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-600 transition">
          Shop Now
        </button>
      </Link>
    </div>
  );
};
