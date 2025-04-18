"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { get } from "@/services/ApiEndPoints";
import { DataTable } from "./data-table";
import { columns } from "./columns";

function ShowUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observer = useRef();

  const LIMIT = 10; 
  const lastFetchedPage = useRef(0);

  const fetchUsers = async (pageNumber) => {
    setLoading(true);
    try {
      const response = await get(`/admin/showUsers?page=${pageNumber}&limit=${LIMIT}`);
      if (response.status === 200) {
        const newUsers = response.data.users;
        setUsers((prev) => {
          const newUserIds = new Set(prev.map(user => user._id));
          const filteredUsers = newUsers.filter(user => !newUserIds.has(user._id));
          return [...prev, ...filteredUsers];
        });
        setHasMore(pageNumber < response.data.totalPages);
        console.log(`Page ${pageNumber} loaded`);
      } else {
        console.error("Failed to fetch users:", response.statusText);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (page <= lastFetchedPage.current) return; 
    fetchUsers(page);
    lastFetchedPage.current = page;
  }, [page]);

  const lastUserRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  return (
    <div className="p-8">
      <h1 className="text-center font-bold text-6xl text-yellow-400 m-4">
        Users
      </h1>
      <DataTable columns={columns} data={users} />
      <div ref={lastUserRef} className="h-10"></div>

      {loading && (
        <p className="text-center text-gray-500 mt-4">Loading more users...</p>
      )}
    </div>
  );
}

export default ShowUsers;
