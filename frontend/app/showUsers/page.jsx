"use client";
import React, { useEffect, useState } from "react";
import { get } from "@/services/ApiEndPoints";
import { DataTable } from "./data-table";
import { columns } from "./columns";

function showUsers() {
  const [Users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await get("/admin/showUsers");
      if (response.status === 200) {
        setUsers(response.data.users);
        console.log("Users data:", response.data.users);
      } else {
        console.error("Failed to fetch users data:", response.statusText);
      }
    } catch (error) {
      console.error("Error fetching users data:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div className="p=8">
      <h1 className="text-center font-bold text-6xl text-yellow-400 m-4">
        Users
      </h1>
      <DataTable columns={columns} data={Users} />
    </div>
  );
}

export default showUsers;
