import React from "react";
import { Loader2 } from "lucide-react";

function Spinner(props) {
  return (
    <div className={`w-full h-[100vh] ${props.className}`}>
      <Loader2
        className={`animate-spin text-[#ffc800]`}
        size={props.size}
        strokeWidth={2.5}
      />
    </div>
  );
}

export default Spinner;
