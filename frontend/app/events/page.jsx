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
    <>
      <div className="min-h-screen text-center text-4xl mt-20">Events Page</div>
      <div className="min-h-screen"></div>
    </>
  );
};

