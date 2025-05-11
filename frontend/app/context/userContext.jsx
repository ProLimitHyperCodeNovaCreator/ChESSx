"use client";

import { createContext, useContext, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [BtnLoading, setBtnLoading] = useState(false);

  async function userMessage(name, email, subject, message) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER}/user/message`,
        {
          email,
          name,
          subject,
          message,
        }
      );

      setBtnLoading(false);
      toast.success(data.message);
    } catch (error) {
      setBtnLoading(false);
      toast.error(error.response?.data?.message || "Something went wrong");
      console.error(error);
    }
  }

  async function userOrder(name, roll, size, color, quantity) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER}/user/order`,
        {
          name,
          roll,
          size,
          color,
          quantity,
        }
      );
      toast.success(data.message);
      setBtnLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setBtnLoading(false);
    }
  }

  async function EventRegister(name, roll, events) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER}/user/event`,
        {
          name,
          roll,
          events,
        }
      );
      toast.success(data.message);
      setBtnLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setBtnLoading(false);
    }
  }

  return (
    <UserContext.Provider
      value={{ BtnLoading, userMessage, userOrder, EventRegister }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);
