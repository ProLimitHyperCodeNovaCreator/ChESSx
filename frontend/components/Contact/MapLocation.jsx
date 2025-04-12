import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";

const MapLocation = () => {
  return (
    <Card className="bg-gray-800 border border-yellow-400 overflow-hidden">
      <CardContent className="p-0">
        <div className="w-full h-64 relative bg-gray-800 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="text-yellow-400 mx-auto" size={32} />
            <p className="text-white font-medium">Our Location</p>
            <p className="text-sm text-gray-300 mt-1">
              IIT Patna , Bihta 801106{" "}
            </p>
            <p className="text-sm text-gray-300 mt-1">Patna, Bihar</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapLocation;
