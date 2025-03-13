"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { UserData } from "../context/userContext";
import axios from "axios";

// later we will add the auth required for this page.
// also below three button only vision for admin we will add this check later after auth function created.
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
        name: "",
        roll: "",
        size: "M",
        color: "GREEN",
        quantity: 1,
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      // console.error(error);
    }
  };

  const handleDownloadFile = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/saveExcel`,
        {
          responseType: "blob", // Important: set responseType to 'blob'
        }
      );

      // Create a blob from the response data
      const file = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // Create a download link
      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = "order_invoice.xlsx"; // Changed extension to match Excel format
      a.click();

      // Clean up by revoking the object URL
      URL.revokeObjectURL(fileURL);

      toast.success("Invoice has been downloaded successfully.");
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Download error:", error);
    }
  };

  const handleViewFile = async () => {
    try {
      window.open(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/viewExcel`,
        "_blank"
      );
      toast.success("Order file opened successfully.");
    } catch (error) {
      toast.error("Failed to open the file.");
      console.error("View file error:", error);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/getpdf`,
        {
          responseType: "blob",
        }
      );
      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = "order_invoice.pdf"; // Changed extension to match PDF format
      a.click();
      URL.revokeObjectURL(fileURL);
      toast.success("Invoice has been downloaded successfully.");
      // Clean up by revoking the object URL
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Download PDF error:", error);
    }
  };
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
          Please fill out the form below to place your order. We appreciate your
          time and look forward to processing your request!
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

        {/* these two buttons only see when user role is admin. for now they see to every user */}
        <div
          onClick={handleDownloadFile}
          className="px-3 rounded-lg py-2 bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono mt-10 "
        >
          Download Excel
        </div>
        <div
          onClick={handleViewFile}
          className="px-3 py-2 rounded-lg bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono mt-2 "
        >
          View Order
        </div>
        <div
          onClick={handleDownloadPDF}
          className="px-3 py-2 rounded-lg bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono mt-2 "
        >
          DownLoad as PDF
        </div>
      </div>
    </div>
  );
}
