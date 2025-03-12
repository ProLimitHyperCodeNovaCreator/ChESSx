import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { PhoneCall, Mail, MapPin } from "lucide-react";

const ContactInfo = () => {
  return (
    <Card className="bg-gray-800 border border-yellow-400">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6 text-white">
          Contact Information
        </h2>
        <div className="space-y-5 text-white">
          {[
            { icon: PhoneCall, title: "Phone", info: "+91 9769565878" },
            { icon: Mail, title: "Email", info: "contact@example.com" },
            {
              icon: MapPin,
              title: "Address",
              info: "IIT Patna, Bihta Kanpa Rd, Patna, Dayalpur Daulatpur, Bihar 801106",
            },
          ].map(({ icon: Icon, title, info }, index) => (
            <div key={index} className="flex items-center space-x-4">
              <Icon className="text-yellow-400" size={24} />
              <div>
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-gray-300">{info}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactInfo;
