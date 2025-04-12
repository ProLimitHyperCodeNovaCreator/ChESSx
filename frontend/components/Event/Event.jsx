"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/free-mode";
import Image from "next/image";

const events = [
  { title: "Chemical Innovations", date: "March 15, 2025", image: "/Logo.png" },
  { title: "Tech Symposium", date: "April 10, 2025", image: "/Logo.png" },
  { title: "AI in Chemistry", date: "May 5, 2025", image: "/Logo.png" },
  { title: "Sustainable Solutions", date: "June 20, 2025", image: "/Logo.png" },
];

export default function EventPage() {
  return (
    <section
      id="events"
      className="relative w-full bg-gradient-to-tr from-zinc-900 to-gray-900 text-white overflow-hidden py-16"
    >
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.3),_transparent_50%)]"></div>
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_bottom_right,_rgba(255,180,0,0.2),_transparent_50%)]"></div>
      <div className="max-w-6xl my-10 mx-auto px-6 text-center">
        <h2 className="md:text-6xl text-5xl font-bold text-yellow-400">
          Annual Events
        </h2>
        <p className="text-lg text-gray-300 mt-2">
          Stay updated with the latest events and workshops.
        </p>
      </div>

      <div className="mt-20 mb-24 w-full flex items-center justify-center">
        <Swiper
          modules={[Autoplay, Keyboard, FreeMode]}
          slidesPerView="auto"
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          freeMode={true}
          keyboard={{ enabled: true }}
          speed={5000}
          allowTouchMove={true} // for drag
          className="w-full cursor-grab active:cursor-grabbing"
        >
          {[...events, ...events, ...events].map((event, index) => (
            <SwiperSlide key={index} className="!w-[300px]">
              <div className="bg-gray-900 rounded-xl shadow-md overflow-hidden p-4 flex flex-col items-center text-center">
                <Image
                  src={event.image}
                  alt={event.title}
                  width={100}
                  height={60}
                  className="w-full object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-orange-400">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-300">{event.date}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
