import { Button } from "@/components/ui/button";
import { post, deleteRequest} from "@/services/ApiEndPoints";
import toast from "react-hot-toast";

async function handleDelete(user) {
  try {
    const response = await deleteRequest(`/admin/delete/${user._id}`);
    if (response.status === 200) {
        toast.success("User deleted successfully!");
      console.log("User deleted successfully:", response.data);
    } else {
      console.error("Failed to delete user:", response.statusText);
    }
  } catch (error) {
    console.error("Error deleting user:", error);
  }
};

async function handleEdit(user) {
    try {
        const response = await post(`/admin/updateUserRole/${user._id}`, {
            role: user.role === "admin" ? "user" : "admin"
        });
        if(response.status === 200){
            toast.success("User role updated successfully!");
            console.log("User role updated successfully:", response.data);
        }
    } catch (error) {
        console.error("Error updating user:", error);
    }
}

export const columns = [
  {
    accessorKey: "role",
    header: "Status",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
        const user = row.original;
  
        return (
          <div className="flex gap-2">
            <Button
              onClick={() => handleEdit(user)}
              variant="outline"
              className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              {user.role === "admin" ? "Dismiss as Admin" : "Give Admin Rights" }
            </Button>
            <Button
              onClick={() => handleDelete(user)}
              variant="destructive"
              className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Delete user
            </Button>
          </div>
        );
    },
  },
];
