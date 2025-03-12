import dynamic from "next/dynamic"; // for optimization need lag to nhi rhi but images ke liye laga diya
import HomeAnimation from "@/components/HeroSection/HomeAnimation";

const AboutSection = dynamic(() => import("@/components/About/About"), {
  loading: () => <p>Loading About...</p>,
});

const TestimonialSection = dynamic(
  () => import("@/components/testinomial/testinomial"),
  {
    loading: () => <p>Loading Testimonials...</p>,
  }
);

const EventPage = dynamic(() => import("@/components/Event/Event"), {
  loading: () => <p>Loading Events...</p>,
});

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
