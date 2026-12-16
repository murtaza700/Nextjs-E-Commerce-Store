"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ISlider {
  path: string;
  alt: string;
  link: string;
}

const HeroSlider = () => {
  const sliders: ISlider[] = [
    { alt: "dd", path: "/banner-1.webp", link: "/" },
    { alt: "a", path: "/banner-2.webp", link: "/" },
    { alt: "a", path: "/banner-3.webp", link: "/" },
  ];
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
      >
        {sliders.length > 0
          ? sliders.map((slide) => (
              <SwiperSlide key={slide.path}>
                <Link href={slide.link}>
                  <Image
                    alt={slide.alt}
                    src={slide.path}
                    width={1920}
                    height={600}
                  />
                </Link>
              </SwiperSlide>
            ))
          : "No Slider!"}
      </Swiper>
      <button
        type="button"
        className="hero-prev hidden absolute top-1/2 left-5 z-10 -translate-y-1/2 shadow-md transition bg-white hover:bg-black hover:text-white size-10 rounded-full sm:flex items-center justify-center"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        className="hero-next hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 size-10 rounded-full  items-center justify-center bg-white hover:bg-black transition hover:text-white shadow-md z-10"
      >
        <ChevronRight size={22} />
      </button>
    </section>
  );
};

export default HeroSlider;
