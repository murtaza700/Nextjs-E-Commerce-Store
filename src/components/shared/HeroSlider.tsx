"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";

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
    <section>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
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
    </section>
  );
};

export default HeroSlider;
