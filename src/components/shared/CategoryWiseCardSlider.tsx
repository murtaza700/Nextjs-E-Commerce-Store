"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import CategoryWiseCard, { ICategoryWiseCard } from "./CategoryWiseCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ICategoryWiseCardSliderProps {
  data: ICategoryWiseCard[];
  title: string;
  link: string;
}

const CategoryWiseCardSlider = ({
  data,
  link,
  title,
}: ICategoryWiseCardSliderProps) => {
  return (
    <section className="m-5">
      <h3 className="text-center font-medium font-sans my-6">{title}</h3>
      {data.length > 1 || data ? (
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            autoplay={{
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
              delay: 2000,
            }}
            spaceBetween={20}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 25 },
            }}
            navigation={{ nextEl: `.${title}-next`, prevEl: `.${title}-prev` }}
          >
            {data.map((d) => (
              <SwiperSlide key={d.id}>
                <CategoryWiseCard product={d} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            className={`${title}-prev absolute left-5 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full shadow-md text-black hover:text-white bg-white hover:bg-black flex items-center justify-center transition-all duration-500`}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            className={`${title}-next absolute right-5 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full shadow-md text-black hover:text-white bg-white hover:bg-black flex items-center justify-center transition-all duration-500`}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      ) : (
        "No Products!"
      )}

      <div className="w-full flex items-center justify-center my-3">
        <Link
          className="bg-black text-white rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[2px] hover:bg-black/80"
          href={link}
        >
          View All
        </Link>
      </div>
    </section>
  );
};

export default CategoryWiseCardSlider;
