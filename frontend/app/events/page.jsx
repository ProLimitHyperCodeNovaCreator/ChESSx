"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { UserData } from "../context/userContext";
import axios from "axios";
import { get, post } from "@/services/ApiEndPoints";
import { useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

// later we will add the auth required for this page.
// also below three button only vision for admin we will add this check later after auth function created.
export default function EventRegister() {
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    events: [],
  });
  const [userData, setUserData] = useState(null);
  const router = useRouter();
  const [live, setLive] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState([]);

  const events = [
    "Football",
    "Table Tennis",
    "Cricket",
    "Badminton",
    "Basketball",
    "Volleyball",
    "Chess",
    "Esports",
  ];

  const handleToggleEvent = (events) => {
    setSelectedEvents((prev) =>
      prev.includes(events)
        ? prev.filter((e) => e !== events)
        : [...prev, events]
    );
  };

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

  const { EventRegister } = UserData();
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Update the form data with selected events
    const updatedFormData = { ...formData, events: selectedEvents };

    try {
      await EventRegister(
        updatedFormData.name,
        updatedFormData.roll,
        updatedFormData.events
      );
      setFormData({
        name: "",
        roll: "",
        events: [],
      });
      setSelectedEvents([]);
     // toast.success("Registration successful!");
    } catch (error) {
    //toast.error("Something went wrong. Please try again later.");
      console.error("Form submission error:", error);
    }
  };

  const handleDownloadFile = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER}/admin/event/saveExcel`,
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
      a.download = "event_registeration.xlsx"; // Changed extension to match Excel format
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
        `${process.env.NEXT_PUBLIC_SERVER}/admin/event/viewExcel`,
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
        `${process.env.NEXT_PUBLIC_SERVER}/admin/event/getpdf`,
        {
          responseType: "blob",
        }
      );
      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = "event_registeration.pdf"; // Changed extension to match PDF format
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
          Register in <span className="text-yellow-400">Event</span>
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Please fill out the form below to register in events. We appreciate
          your time and look forward to processing your request!
        </p>
      </div>

      <div className="mb-3 text-sm text-yellow-400 text-center italic h-10">
        {live
          ? " "
          : "⚠️ Form is currently closed. Toggle 'Go Live' to enable it."}
      </div>

      <div className="w-full max-w-md bg-gray-900 border border-yellow-400 p-6 rounded-xl relative z-[1000] shadow-lg ">
        <h2 className="text-2xl font-bold text-white text-center mb-4">
          Registeration Form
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
          <div className="p-6 bg-gray-900 border border-yellow-400 rounded-xl shadow-lg">
            <h3 className="mb-4 text-xl font-semibold text-white">
              Select Events:
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {events.map((events) => (
                <div
                  key={events}
                  onClick={() => handleToggleEvent(events)}
                  className={`
              flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ease-in-out
              ${
                selectedEvents.includes(events)
                  ? "bg-yellow-500/20 border-2 border-yellow-400"
                  : "bg-gray-800 border-2 border-gray-700 hover:border-gray-600"
              }
            `}
                >
                  <div className="relative flex items-center justify-center">
                    <div
                      className={`
                  w-6 h-6 rounded border-2 flex items-center justify-center transition-colors
                  ${
                    selectedEvents.includes(events)
                      ? "bg-yellow-400 border-yellow-400"
                      : "border-gray-500 bg-gray-800"
                  }
                `}
                    >
                      {selectedEvents.includes(events) && (
                        <Check
                          size={16}
                          className="text-gray-900"
                          strokeWidth={3}
                        />
                      )}
                    </div>
                  </div>
                  <span className="ml-3 text-white text-lg">{events}</span>

                  {/* Accent decoration */}
                  {selectedEvents.includes(events) && (
                    <div className="ml-auto">
                      <div className="w-2 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Show selected count */}
            <div className="mt-5 flex justify-between items-center">
              <p className="text-gray-400">
                {selectedEvents.length === 0
                  ? "No events selected"
                  : `${selectedEvents.length} events${
                      selectedEvents.length > 1 ? "s" : ""
                    } selected`}
              </p>

              {selectedEvents.length > 0 && (
                <button
                  onClick={() => setSelectedEvents([])}
                  className="px-3 py-1 text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <button
            type="submit"
            className={`bg-yellow-500 text-black font-semibold p-3 rounded-lg transition ${
              !live ? "opacity-50 cursor-not-allowed" : "hover:bg-yellow-600"
            }`}
            disabled={!live}
          >
            Submit Form
          </button>
        </form>

        {userData?.role === "admin" && (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
