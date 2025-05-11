import { Button } from "@/components/ui/button";
import { post } from "@/services/ApiEndPoints";
import toast from "react-hot-toast";

export const columns = ({ fetchUsers, currentPage }) => [
  {
    accessorKey: "role",
    header: "Status",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <span className={`font-medium ${
          user.role === 'admin' ? 'text-blue-600' : 'text-gray-600'
        }`}>
          {user.role.toUpperCase()}
        </span>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "isBanned", 
    header: "Banned Status",
    cell: ({ row }) => row.original.isBanned ? "Banned" : "Unbanned",
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const user = row.original;

      const handleBanToggle = async (user) => {
        try {
          const endpoint = user.isBanned 
            ? `/admin/unBanUser/${user._id}`
            : `/admin/banUser/${user._id}`;
          
          const response = await post(endpoint);
          
          if (response.status === 200) {
            toast.success(`User ${user.isBanned ? 'Unbanned' : 'Banned'} successfully!`);
            fetchUsers(currentPage, true); 
          } else {
            toast.error(`Failed to ${user.isBanned ? 'unban' : 'ban'} user`);
          }
        } catch (error) {
          toast.error(`Error ${user.isBanned ? 'unbanning' : 'banning'} user`);
          console.error(`Error ${user.isBanned ? 'unbanning' : 'banning'} user:`, error);
        }
      };


      async function handleEdit(user) {
        try {
          const response = await post(`/admin/updateUserRole/${user._id}`, {
            role: user.role === "admin" ? "user" : "admin",
          });
          if (response.status === 200) {
            toast.success("User role updated successfully!");
            fetchUsers(currentPage, true);
            console.log("User role updated successfully:", response.data);
          }
        } catch (error) {
          console.error("Error updating user:", error);
        }
      }

      return (
        <div className="flex gap-2">
          <Button
            onClick={() => handleEdit(user)}
            variant="outline"
            className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            {user.role === "admin" ? "Dismiss as Admin" : "Give Admin Rights"}
          </Button>
          <Button
            onClick={()=>handleBanToggle(user)}
            variant={user.isBanned ? "default" : "destructive"}
            className={`px-3 py-1 rounded-md ${
              user.isBanned 
                ? "bg-green-500 hover:bg-green-600" 
                : "bg-red-500 hover:bg-red-600"
            } text-white`}
          >
            {user.isBanned ? "Unban User" : "Ban User"}
          </Button>
        </div>
      );
    },
  },
];
