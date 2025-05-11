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

export function CreateTeam() {
    const [name, setName] = useState("Light Yagami");
    const [designation, setDesignation] = useState("L-imination Coorinator");
    const [image, setImage] = useState(null);
    const [linkedInUrl, setLinkedInUrl] = useState("");
    const [instagramUrl, setInstagramUrl] = useState("");
    const [email, setEmail] = useState("");

    const handleform = async (e) => {
        try {
            e.preventDefault();
            const data = {
                name,
                designation,
                image,
                linkedInUrl,
                instagramUrl,
                email
            };
            console.log(data);
            const response = await post("/admin/createTeam", data);
            console.log(response.data);
            if (response.status === 200) {
                toast.success("Team member created successfully!");
                setName("");
                setDesignation("");
                setEmail("");
                setImage(null);
                setLinkedInUrl("");
                setInstagramUrl("");
            } else {
                toast.error("Failed to create team member.");
            }
        } catch (error) {
            console.error("Error creating team member:", error);
            toast.error("Error creating team member. Please try again.");
        }
    }

    function convertToBase64(e) {
        const file = e.target.files[0];
        if (file) {
            if(file.size > 5 * 1024 * 1024) { // 10MB limit
                toast.error("File size exceeds the limit of 5MB.");
                return;
            }
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.onerror = (error) => {
                console.error("Error converting file to base64:", error);
                toast.error("Error converting file to base64.");
            }
        }
    }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="relative bg-gradient-to-b from-black to-gray-900 border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20 team-card h-[450px] flex items-center justify-center text-8xl text-gray-500 font-extrabold cursor-pointer hover:text-orange-400 hover:font-bold">+</div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Team Member</DialogTitle>
          <DialogDescription>
          Spirit Animal: Note - all the cool ones are taken.
          </DialogDescription>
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
                    <Label htmlFor="image" className="text-right">
                    Image File(.png, .jpeg., .jpg. Max size: 5MB)
                    </Label>
                    <Input id="image" type="file" className="col-span-3" onChange={(e)=>convertToBase64(e)} />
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
                <Button type="submit">Create Member</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
