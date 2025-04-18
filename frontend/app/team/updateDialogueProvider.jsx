import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React,{useState} from "react";
import { post } from "@/services/ApiEndPoints";
import toast from "react-hot-toast";

export function UpdateTeam({member}) {
    const [name, setName] = useState(member.name);
    const [designation, setDesignation] = useState(member.designation);
    const [imageUrl, setImageUrl] = useState(member.imageUrl);
    const [linkedInUrl, setLinkedInUrl] = useState(member.linkedInUrl || "");
    const [instagramUrl, setInstagramUrl] = useState(member.instagramUrl || "");
    const [email, setEmail] = useState(member.email);

    const handleform = async (e) => {
        try {
            e.preventDefault();
            const data = {
                name,
                designation,
                imageUrl,
                linkedInUrl,
                instagramUrl,
                email
            };
            console.log(data);
            const response = await post(`/admin/updateTeam/${member._id}`, data);
            console.log(response.data);
            if (response.status === 200) {
                toast.success("Team member Updated successfully!");
                setName("");
                setDesignation("");
                setEmail("");
                setImageUrl("");
                setLinkedInUrl("");
                setInstagramUrl("");
            } else {
                toast.error("Failed to Update team member.");
            }
        } catch (error) {
            console.error("Error updating team member:", error);
            toast.error("Error updating team member. Please try again.");
        }
    }

  return (
    <Dialog>
      <DialogTrigger asChild>
      <button
                  className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black font-extrabold text-2xl shadow-md hover:bg-yellow-500/70 transition"
                >
                  ✎
                </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Team Member</DialogTitle>
        </DialogHeader>
        <form onSubmit={(e)=>{handleform(e)}} className="text-white">
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                    Name
                    </Label>
                    <Input id="name" type="text" value={name} className="col-span-3" onChange={(e)=>setName(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="designation" className="text-right">
                    Designation
                    </Label>
                    <Input id="designation" type="text" value={designation} className="col-span-3" onChange={(e)=>setDesignation(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                    Email
                    </Label>
                    <Input id="email" type="email" value={email} className="col-span-3" onChange={(e)=>setEmail(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="imageUrl" className="text-right">
                    Image URL
                    </Label>
                    <Input id="imageUrl" value={imageUrl} className="col-span-3" onChange={(e)=>setImageUrl(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="linkedInUrl" className="text-right">
                    LinkedIn URL
                    </Label>
                    <Input id="linkedInUrl" value={linkedInUrl} className="col-span-3" onChange={(e)=>setLinkedInUrl(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="instagramUrl" className="text-right">
                    Instagram URL
                    </Label>
                    <Input id="instagramUrl" value={instagramUrl} className="col-span-3" onChange={(e)=>setInstagramUrl(e.target.value)} />
                </div>
            </div>
            <DialogFooter>
                <Button type="submit">Update Member</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
