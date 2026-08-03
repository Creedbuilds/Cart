import { useState } from "react";
import apple from "../assets/apple.jpeg";
import banana from "../assets/banana.jpeg";
import tomato from "../assets/tomato.jpeg";
import carrot from "../assets/carrot.jpeg";
import Cartlist from "./cartlist";
import Ordersum from "./Ordersum";

const Cartdata = [
  {
    id: 1,
    image: apple,
    name: "Red Apples",
    category: "Fruit",
    weight: "250 gm",
    price: 4,
    quantity: 1,
  },
  {
    id: 2,
    image: banana,
    name: "Fresh Banana",
    category: "Fruit",
    weight: "250 gm",
    price: 6,
    quantity: 1,
  },
  {
    id: 3,
    image: tomato,
    name: "Tomato",
    category: "Vegetables",
    weight: "250 gm",
    price: 9,
    quantity: 1,
  },
  {
    id: 4,
    image: carrot,
    name: "Carrots",
    category: "Vegetables",
    weight: "250 gm",
    price: 5,
    quantity: 1,
  },
];

export default function Cart() {
  const [cart, setCart] = useState(Cartdata);

  function increment(id) {
    const newCart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });

    setCart(newCart);
  }

  function decrement(id) {
    const newCart = cart.map((item) => {
      if (item.id === id && item.quantity > 1) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }
      return item;
    });

    setCart(newCart);
  }

  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].quantity;
  }

  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  return (
  <div className="min-h-screen bg-[#FFF7F3] flex justify-center items-center p-4">

    <div className="bg-white w-full max-w-sm lg:max-w-5xl rounded-[35px] p-6 lg:p-10 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <button className="w-12 h-12 rounded-full bg-[#FFF5F2] text-[#F85A00] text-2xl flex items-center justify-center">
         -
        </button>

        <h1 className="text-3xl font-bold">
          My Cart
        </h1>

        <div className="w-12"></div>

      </div>

      <div className="flex flex-col lg:flex-row gap-10">

        <Cartlist
          cart={cart}
          increment={increment}
          decrement={decrement}
        />

        <Ordersum
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
        />

      </div>

    </div>

  </div>
);
}