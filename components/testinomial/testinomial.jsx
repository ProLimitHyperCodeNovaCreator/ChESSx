"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

const testimonials = [
  {
    name: "Sanchay",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "his society offers many benefits. Highly recommended!",
  },
  {
    name: "Sandhya",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "Amazing experience! The team is very supportive and innovative.",
  },
  {
    name: "Yash Raj",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "High quality work and great workshop support. A fantastic experience!",
  },
  {
    name: "Nishant",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "his society offers many benefits. Highly recommended!",
  },
  {
    name: "Sandhya",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "Amazing experience! The team is very supportive and innovative.",
  },
  {
    name: "Yash Raj",
    role: "POC, Dr. Reddy",
    image: "/Logo.png",
    text: "High quality work and great workshop support. A fantastic experience!",
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-gradient-to-tl from-zinc-900 to-gray-900 text-white relative">
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.3),_transparent_50%)]"></div>
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_bottom_right,_rgba(255,180,0,0.2),_transparent_50%)]"></div>
      <div className="max-w-5xl mx-auto my-10  text-center px-6">
        <h2 className="text-4xl  md:text-6xl font-bold text-yellow-400">
          What Our Clients Say
        </h2>
        <p className="text-lg text-gray-300 mt-2">
          Real feedback from our valued customers.
        </p>
      </div>

      <Swiper
        modules={[EffectCards]}
        grabCursor={true}
        effect="cards"
        loop={true}
        slidesPerView={"auto"}
        className="my-10 w-full max-w-4xl mx-auto px-4  overflow-hidden "
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide
            key={index}
            className="max-w-[80%] md:max-w-[60%] lg:max-w-[45%]"
          >
            <div className="bg-gray-950 p-6 rounded-xl shadow-md flex flex-col items-center text-center">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full border-4 border-yellow-500 mb-4"
              />
              <p className="text-lg text-gray-200 italic">
                "{testimonial.text}"
              </p>
              <h3 className="mt-4 text-xl font-semibold text-orange-400">
                {testimonial.name}
              </h3>
              <span className="text-sm text-gray-400">{testimonial.role}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
