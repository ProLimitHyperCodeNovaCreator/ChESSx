import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const HeroTitle = () => {
  const router = useRouter();

  return (
    <>
      {/* Glass card effect as we discussed */}
      <div className="relative z-10 p-8 md:p-12 backdrop-blur-lg bg-white/10 rounded-2xl border text-center border-white/10 shadow-2xl max-w-4xl mx-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">
          Chemical Engineering Student Society
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Bridging the gap between academia and industry in chemical engineering
          through innovation, collaboration and excellence.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={"#about"}
            className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg shadow-lg hover:shadow-orange-500/20 
      transition duration-300 transform hover:-translate-y-1"
          >
            About Us
          </Link>
          <button
            onClick={() => {
              router.push("/contact");
            }}
            className="px-8 py-3 bg-transparent border border-white/30 text-white font-semibold rounded-lg shadow-lg hover:bg-white/10 transition 
duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-orange-500/10 to-transparent" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-yellow-500/20 blur-3xl rounded-full" />
      <div className="absolute -top-16 -right-16 w-64 h-64 bg-orange-500/10 blur-3xl rounded-full" />

      <div className="absolute bottom-10 right-10 flex items-center gap-6 text-white/60">
        <Link
          href={"/contact"}
          className="cursor-pointer hover:text-white transition-colors"
        >
          Instagram
        </Link>
        <Link
          href={
            "https://www.linkedin.com/company/chemical-engineering-students-society-chessx-iit-patna/"
          }
          target="_blank"
          className="cursor-pointer hover:text-white transition-colors"
        >
          LinkedIn
        </Link>
        <Link
          href={"/contact"}
          className="cursor-pointer hover:text-white transition-colors"
        >
          Contact
        </Link>
      </div>
    </>
  );
};

export default HeroTitle;
