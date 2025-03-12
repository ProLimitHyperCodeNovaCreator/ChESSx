"use client"

import { createContext, useContext, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
    const server = "http://localhost:8000"
  const [BtnLoading, setBtnLoading] = useState(false);

  async function userMessage(name, email , subject , message) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/user/message`, {
        email,
        name,
        subject,
        message,
      });

    setBtnLoading(false);
    toast.success(data.message);
    

    } catch (error) {
      setIsAuth(false);
      setBtnLoading(false);
      toast.error(error.response.data.message);
      console.error(error);
    }
  }

  return (
    <UserContext.Provider
      value={{
        BtnLoading,
        userMessage
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);
