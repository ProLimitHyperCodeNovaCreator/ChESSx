import AboutSection from "@/components/About/About";
import EventPage from "@/components/Event/Event";
import HomeAnimation from "@/components/HeroSection/HomeAnimation";
import TestimonialSection from "@/components/testinomial/testinomial";

export default function Home() {
  return (
    <>
      <HomeAnimation />
      <AboutSection />
      <TestimonialSection />
      <div className="relative w-full h-[2px] bg-gradient-to-r from-yellow-200 via-orange-500 to-yellow-300">
        {/* Glowing shadow */}
        <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-b from-yellow-500 to-orange-200 blur-lg opacity-50"></div>
      </div>

      <EventPage />
    </>
  );
}
