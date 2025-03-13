"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { UserData } from "../context/userContext";

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    size: "M",
    color: "GREEN",
    quantity: 1,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.toUpperCase() });
  };

  const { userOrder } = UserData();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userOrder(
        formData.name,
        formData.roll,
        formData.size,
        formData.color,
        formData.quantity
      );
      setFormData({
        name : "",
        roll : "",
        size : "M",
        color : "GREEN",
        quantity : 1,
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      // console.error(error);
    }
  };


// later we will add the auth required for this page.

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white px-4 py-12 overflow-hidden">

<div className="absolute inset-0 md:bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.3),_transparent_50%)]"></div>
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_bottom_right,_rgba(255,180,0,0.2),_transparent_50%)]"></div>

        {/* Header Section */}
        <div className="text-center mb-12 relative z-[1000]">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Place your <span className="text-yellow-400">Order</span>
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Please fill out the form below to place your order. We appreciate your time and look forward to processing your request!
          </p>
        </div>


      <div className="w-full max-w-md bg-gray-900 border border-yellow-400 p-6 rounded-xl relative z-[1000] shadow-lg ">
        <h2 className="text-2xl font-bold text-white text-center mb-4">
          Branch Hoodie Order Form
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Name"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-800 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            name="roll"
            value={formData.roll}
            placeholder="Roll Number"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-800 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <select
            name="size"
            value={formData.size}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 border border-yellow-400 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
          </select>
          <select
            name="color"
            value={formData.color}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 border border-yellow-400 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="GREEN">GREEN</option>
            <option value="BLUE">BLUE</option>
            <option value="BROWN">BROWN</option>
            <option value="ORANGE">ORANGE</option>
          </select>
          <input
            type="number"
            name="quantity"
            
            value={formData.quantity}
            min="1"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-gray-800 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            type="submit"
            className="bg-yellow-500 text-black font-semibold p-3 rounded-lg hover:bg-yellow-600  transition"
          >
            Submit Order
          </button>
        </form>
      </div>
    </div>
  );
}
