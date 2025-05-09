"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { UserData } from "../context/userContext";
import axios from "axios";
import { get, post } from "@/services/ApiEndPoints";
import { useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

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
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState({
    download: false,
    view: false,
    pdf: false,
  });
  const router = useRouter();
  const [live, setLive] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const [useRes, liveStatus] = await Promise.all([
          get("/user/user"),
          get("/user/getLiveStatus"),
        ]);
        setUserData(useRes.data.user);
        setLive(liveStatus.data.liveStatus);
      } catch (error) {
        if (error.status === 401) {
          router.push("/login");
          toast.error("You need to be logged in");
        } else {
          console.error("Error fetching user data:", error);
        }
      }
    };
    init();
  }, []);

  const handleLiveToggle = async (status) => {
    try {
      const response = await post("/admin/toggleLiveState", {
        liveStatus: status,
      });
      if (response.status === 200) {
        toast.success("Live status updated successfully!");
        console.log("Live status updated successfully:", response.data);
      } else {
        toast.error("Failed to update live status.");
      }
    } catch (error) {
      console.error("Error updating live status:", error);
      toast.error("Error updating live status. Please try again.");
    }
  };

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
    setLoading((prev) => ({ ...prev, download: true }));
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/saveExcel`,
        { responseType: "blob" }
      );

      const file = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = "order_invoice.xlsx";
      a.click();
      URL.revokeObjectURL(fileURL);

      toast.success("Invoice has been downloaded successfully.");
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Download error:", error);
    } finally {
      setLoading((prev) => ({ ...prev, download: false }));
    }
  };

  const handleViewFile = async () => {
    setLoading((prev) => ({ ...prev, view: true }));
    try {
      window.open(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/viewExcel`,
        "_blank"
      );
      toast.success("Order file opened successfully.");
    } catch (error) {
      toast.error("Failed to open the file.");
      console.error("View file error:", error);
    } finally {
      setLoading((prev) => ({ ...prev, view: false }));
    }
  };

  const handleDownloadPDF = async () => {
    setLoading((prev) => ({ ...prev, pdf: true }));
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/getpdf`,
        { responseType: "blob" }
      );

      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = "order_invoice.pdf";
      a.click();
      URL.revokeObjectURL(fileURL);

      toast.success("Invoice has been downloaded successfully.");
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Download PDF error:", error);
    } finally {
      setLoading((prev) => ({ ...prev, pdf: false }));
    }
  };
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white px-4 py-12 overflow-hidden">
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.3),_transparent_50%)]"></div>
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_bottom_right,_rgba(255,180,0,0.2),_transparent_50%)]"></div>

      <div className="flex justify-center absolute md:top-16 md:right-8 top-6 right-4">
        {userData && userData.role === "admin" && (
          <div className="flex flex-col items-center justify-center space-y-2">
            <Switch
              checked={live}
              onCheckedChange={() => {
                handleLiveToggle(!live);
                setLive(!live);
              }}
              id="edit-mode"
            />
            <Label htmlFor="edit-mode">{live ? "Close Form" : "Go Live"}</Label>
          </div>
        )}
      </div>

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

      <div className="mb-3 text-sm text-yellow-400 text-center italic h-10">
        {live
          ? " "
          : "⚠️ Form is currently closed. Toggle 'Go Live' to enable it."}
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
            className={`bg-yellow-500 text-black font-semibold p-3 rounded-lg transition ${
              !live ? "opacity-50 cursor-not-allowed" : "hover:bg-yellow-600"
            }`}
            disabled={!live}
          >
            Submit Order
          </button>
        </form>

        {userData?.role ==="admin" && (
          <>
            <div className="flex flex-col items-center gap-2 mt-10 w-full px-4">
              <div
                onClick={handleDownloadFile}
                className={`w-full px-3 py-2 rounded-lg bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono ${
                  loading.download ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={loading.download}
              >
                {loading.download ? "Loading..." : "Download Excel"}
              </div>

              <div
                onClick={handleViewFile}
                className={`w-full px-3 py-2 rounded-lg bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono ${
                  loading.view ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={loading.view}
              >
                {loading.view ? "Opening..." : "View Order"}
              </div>

              <div
                onClick={handleDownloadPDF}
                className={`w-full px-3 py-2 rounded-lg bg-yellow-400 text-center hover:bg-yellow-500 cursor-pointer text-black font-mono ${
                  loading.pdf ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={loading.pdf}
              >
                {loading.pdf ? "Loading..." : "Download as PDF"}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
